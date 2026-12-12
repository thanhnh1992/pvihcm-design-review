const path = require('node:path');
const { parseArgs } = require('node:util');
const { createServer } = require('http-server');

const { values } = parseArgs({
  options: {
    port: { type: 'string', default: process.env.PORT || '3000' },
    host: { type: 'boolean' },
  },
});

const server = createServer({
  root: path.resolve(__dirname, '../dist'),
  cache: -1,
  showDir: false,
  autoIndex: false,
});

server.listen(Number(values.port), '0.0.0.0');
