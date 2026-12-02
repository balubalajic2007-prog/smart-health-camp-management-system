import 'dotenv/config';
import http from 'http';
import path from 'path';
import express from 'express';
import rateLimit from 'express-rate-limit';
import { Server as SocketIOServer } from 'socket.io';
import { createServer as createViteServer } from 'vite';
import { initDatabase } from './server/db/store.js';
import authRoutes from './server/routes/auth.js';
import aiRoutes from './server/routes/ai.js';
import { createHubRouter } from './server/routes/hub.js';

const PORT = 3000;

async function startServer() {
  await initDatabase();

  const app = express();
  const server = http.createServer(app);
  const io = new SocketIOServer(server, {
    cors: {
      origin: false,
    },
  });

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '12mb' }));

  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 60,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many authentication attempts. Please try again shortly.' },
  });

  const aiLimiter = rateLimit({
    windowMs: 5 * 60 * 1000,
    max: 60,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'AI request rate limit reached. Please wait a moment.' },
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'Smart Community Health Hub' });
  });

  app.use('/api/auth', authLimiter, authRoutes);
  app.use('/api/ai', aiLimiter, aiRoutes);
  app.use('/api', createHubRouter(io));

  io.on('connection', (socket) => {
    socket.emit('connected', { message: 'Live queue & camp telemetry connected' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Smart Community Health Hub running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Smart Community Health Hub server:', err);
  process.exit(1);
});
