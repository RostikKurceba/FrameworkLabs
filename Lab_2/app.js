const http = require('http');
const config = require('./config');

let shuttingDown = false;

// ===== LOGGER =====
function log(req, statusCode, startTime) {
  const now = new Date().toISOString();
  const duration = Date.now() - startTime;

  let level = 'INFO';
  if (statusCode >= 400 && statusCode < 500) level = 'WARN';
  if (statusCode >= 500) level = 'ERROR';

  if (
    config.NODE_ENV === 'development' ||
    (config.NODE_ENV === 'production' && statusCode >= 400)
  ) {
    console.log(
      `${now} | ${level} | ${req.method} | ${req.url} | ${statusCode} | ${duration}ms`
    );
  }
}

// ===== SERVER =====
const server = http.createServer((req, res) => {
  const start = Date.now();

  if (req.method === 'GET' && req.url === '/health') {
    const response = {
      pid: process.pid,
      nodeVersion: process.version,
      platform: process.platform,
      uptime: process.uptime(),
      memoryUsage: process.memoryUsage(),
    };

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(response));

    log(req, 200, start);
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found');

  log(req, 404, start);
});

// ===== GRACEFUL SHUTDOWN =====
function gracefulShutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;

  console.log(`⚠️ Received ${signal}. Shutting down...`);

  const timeout = setTimeout(() => {
    console.error('❌ Force shutdown after timeout');
    process.exit(1);
  }, 10000);

  server.close((err) => {
    clearTimeout(timeout);

    if (err) {
      console.error('❌ Error during shutdown:', err);
      process.exit(1);
    }

    console.log('✅ Server closed successfully');
    process.exit(0);
  });
}

// ===== SIGNAL HANDLERS =====
process.on('SIGINT', gracefulShutdown);
process.on('SIGTERM', gracefulShutdown);

// ===== GLOBAL ERROR HANDLERS =====
process.on('uncaughtException', (err) => {
  console.error('❌ Uncaught Exception:', err);
  gracefulShutdown('uncaughtException');
});

process.on('unhandledRejection', (reason) => {
  console.error('❌ Unhandled Rejection:', reason);
  gracefulShutdown('unhandledRejection');
});

// ===== START SERVER =====
server.listen(config.PORT, config.HOSTNAME, () => {
  console.log(
    `🚀 Server running at http://${config.HOSTNAME}:${config.PORT}`
  );
});