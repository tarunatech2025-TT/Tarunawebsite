import { Server } from 'socket.io';
import { env } from '../config/env.js';

let ioInstance = null;

function resolveDomainFromPath(path = '') {
  const clean = path.toLowerCase();
  if (clean.includes('/brand')) return 'brand';
  if (clean.includes('/home')) return 'home';
  if (clean.includes('/about')) return 'about';
  if (clean.includes('/services')) return 'services';
  if (clean.includes('/products')) return 'products';
  if (clean.includes('/projects')) return 'projects';
  if (clean.includes('/education') || clean.includes('/courses')) return 'education';
  if (clean.includes('/blog')) return 'blog';
  if (clean.includes('/global')) return 'global';
  if (clean.includes('/contact')) return 'contact';
  if (clean.includes('/consultations')) return 'consultations';
  if (clean.includes('/demo-requests')) return 'demo-requests';
  if (clean.includes('/careers')) return 'careers';
  return 'all';
}

export function initSocket(httpServer) {
  ioInstance = new Server(httpServer, {
    cors: {
      origin: env.corsOrigin || '*',
      credentials: true,
    },
    transports: ['websocket', 'polling'],
  });

  ioInstance.on('connection', (socket) => {
    socket.emit('connected', { ok: true, timestamp: Date.now() });
  });

  return ioInstance;
}

export function emitContentUpdate(domain, meta = {}) {
  if (!ioInstance) return;
  ioInstance.emit('cms:updated', {
    domain,
    ...meta,
    timestamp: Date.now(),
  });
}

/**
 * Express middleware that broadcasts real-time Socket.IO invalidation events
 * whenever any mutating API call (POST/PUT/PATCH/DELETE) succeeds.
 */
export function realtimeSyncMiddleware(req, res, next) {
  const method = req.method.toUpperCase();
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') {
    return next();
  }

  res.on('finish', () => {
    if (res.statusCode >= 200 && res.statusCode < 300) {
      const path = req.originalUrl || req.url || '';
      if (path.startsWith('/api/auth') || path.startsWith('/api/admin/upload')) {
        return;
      }
      const domain = resolveDomainFromPath(path);
      emitContentUpdate(domain, { method, path });
    }
  });

  next();
}
