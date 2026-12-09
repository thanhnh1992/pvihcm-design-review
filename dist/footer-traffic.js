const endpoint = '/api/luot-truy-cap';
const sessionKey = 'pvihcm.footer-traffic.session';
const number = new Intl.NumberFormat('vi-VN');
const sampleVisits = 747;
const estimatedDays = 60;

export function mountFooterTraffic(analyticsAllowed) {
  const footer = document.querySelector('.site-footer .footer-bottom');
  if (!footer || footer.querySelector('.footer-traffic')) return;

  const panel = document.createElement('section');
  panel.className = 'footer-traffic';
  panel.setAttribute('aria-label', 'Thống kê truy cập website');
  panel.innerHTML = `
    <dl>
      <div><dt>Lượt truy cập ước tính trong ${estimatedDays} ngày đầu</dt><dd>${number.format(sampleVisits * estimatedDays)}</dd></div>
      <div><dt>Đang online</dt><dd data-online-count>—</dd></div>
    </dl>
    <p>Ước tính từ ${number.format(sampleVisits)} lượt truy cập trong 24 giờ. Số online tính các phiên đồng ý đo lường và hoạt động trong 5 phút gần nhất.</p>`;
  footer.append(panel);

  const online = panel.querySelector('[data-online-count]');
  let inView = false;
  let lastReported = 0;
  let sessionId;
  let loading = false;

  function getSessionId() {
    if (sessionId) return sessionId;
    try {
      sessionId = sessionStorage.getItem(sessionKey) || crypto.randomUUID();
      sessionStorage.setItem(sessionKey, sessionId);
    } catch {
      sessionId ||= crypto.randomUUID();
    }
    return sessionId;
  }

  async function refresh() {
    if (document.hidden || loading) return;
    const now = Date.now();
    const report = analyticsAllowed() && now - lastReported >= 120000;
    if (!report && !inView) return;

    loading = true;
    try {
      const response = await fetch(endpoint, report ? {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: getSessionId() }),
        signal: AbortSignal.timeout(6000),
      } : { signal: AbortSignal.timeout(6000) });
      const data = await response.json();
      if (!response.ok || !data.ok || !Number.isSafeInteger(data.online) || data.online < 0) throw new Error('Count unavailable');
      online.textContent = number.format(data.online);
      if (report) lastReported = now;
    } catch {
      online.textContent = '—';
    } finally {
      loading = false;
    }
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) refresh();
    }, { rootMargin: '160px' });
    observer.observe(panel);
  } else {
    inView = true;
  }
  window.addEventListener('pvi:privacy-change', () => {
    if (!analyticsAllowed()) {
      sessionId = undefined;
      lastReported = 0;
      try { sessionStorage.removeItem(sessionKey); } catch { /* Storage may be disabled. */ }
    }
    refresh();
  });
  document.addEventListener('visibilitychange', refresh);
  setInterval(refresh, 60000);
  refresh();
}
