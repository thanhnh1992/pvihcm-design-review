import { DurableObject } from 'cloudflare:workers';

const activeWindow = 5 * 60 * 1000;
const sessionPattern = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
const statusHeaders = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };

function response(status, data, headers) {
  return Response.json(data, { status, headers: { ...statusHeaders, ...headers } });
}

export async function handleFooterTraffic(request, env) {
  const { method } = request;
  if (method !== 'GET' && method !== 'POST') {
    return response(405, { ok: false }, { Allow: 'GET, POST' });
  }

  let sessionId;
  if (method === 'POST') {
    if (request.headers.get('Origin') !== new URL(request.url).origin) {
      return response(403, { ok: false });
    }
    if (!/^application\/json\b/i.test(request.headers.get('Content-Type') ?? '')) {
      return response(415, { ok: false });
    }
    const reader = request.body?.getReader();
    if (!reader) return response(400, { ok: false });
    const body = new Uint8Array(256);
    let size = 0;
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (size + value.length > body.length) {
          await reader.cancel();
          return response(413, { ok: false });
        }
        body.set(value, size);
        size += value.length;
      }
      sessionId = JSON.parse(new TextDecoder().decode(body.subarray(0, size)))?.sessionId;
    } catch {
      return response(400, { ok: false });
    }
    if (typeof sessionId !== 'string' || !sessionPattern.test(sessionId)) {
      return response(400, { ok: false });
    }
  }

  try {
    const traffic = env.FOOTER_TRAFFIC.getByName('pvihcm');
    const online = await traffic.count(sessionId?.toLowerCase());
    return response(200, { ok: true, online });
  } catch {
    return response(503, { ok: false });
  }
}

export class FooterTraffic extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS sessions (id TEXT PRIMARY KEY, seen INTEGER NOT NULL)');
  }

  async count(sessionId) {
    const now = Date.now();
    if (sessionId) {
      this.sql.exec(
        'INSERT INTO sessions (id, seen) VALUES (?, ?) ON CONFLICT(id) DO UPDATE SET seen = excluded.seen',
        sessionId,
        now,
      );
      if (await this.ctx.storage.getAlarm() === null) {
        await this.ctx.storage.setAlarm(now + activeWindow);
      }
    }
    return this.sql.exec('SELECT COUNT(*) AS online FROM sessions WHERE seen > ?', now - activeWindow).one().online;
  }

  async alarm() {
    this.sql.exec('DELETE FROM sessions WHERE seen <= ?', Date.now() - activeWindow);
    const { oldest } = this.sql.exec('SELECT MIN(seen) AS oldest FROM sessions').one();
    if (oldest !== null) await this.ctx.storage.setAlarm(oldest + activeWindow);
  }
}
