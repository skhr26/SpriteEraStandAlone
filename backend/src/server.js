import http from 'http';
import app from './app.js';
import { env } from './config/env.js';

const server = http.createServer(app);

server.listen(env.port, () => {
  console.log(`[Navbharat API] running on http://localhost:${env.port}${env.apiPrefix} (${env.nodeEnv})`);
});

const shutdown = (signal) => {
  console.log(`\n[Navbharat API] ${signal} received. Closing HTTP server...`);
  server.close(() => {
    console.log('[Navbharat API] Server closed gracefully.');
    process.exit(0);
  });
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
