import http from 'http';
import app from './app.js';
import { env } from './config/env.js';
import { seedDatabase } from './database/seed.js';
import { initSocket } from './realtime/socket.js';
import { careersService } from './modules/careers/services/careersService.js';

const SIX_HOURS_MS = 6 * 60 * 60 * 1000;

async function start() {
  try {
    await seedDatabase();
    await careersService.cleanupExpiredResumes();
  } catch (err) {
    console.error('Database seed warning (check DATABASE_URL in server/.env):', err.message);
  }

  setInterval(() => {
    careersService.cleanupExpiredResumes();
  }, SIX_HOURS_MS).unref();

  const httpServer = http.createServer(app);
  initSocket(httpServer);

  httpServer.listen(env.port, () => {
    console.log(`Server + Socket.IO running on http://localhost:${env.port}`);
  });
}

start();
