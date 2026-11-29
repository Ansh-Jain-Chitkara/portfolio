import express, { type ErrorRequestHandler } from 'express';

/** Builds the Express app (kept separate from server.ts so it can be tested without listening). */
export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  // nginx is the only proxy hop (decisions/0008) → req.ip is the real client address.
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '10kb' }));

  const api = express.Router();

  api.get('/health', (_req, res) => {
    res.json({ status: 'ok', uptimeSeconds: Math.round(process.uptime()) });
  });

  // Unknown /api routes → JSON 404 (never fall through to anything HTML-shaped).
  api.use((_req, res) => {
    res.status(404).json({ error: 'Not found' });
  });

  app.use('/api', api);

  const onError: ErrorRequestHandler = (err, _req, res, _next) => {
    const status = typeof err?.status === 'number' ? err.status : 500;
    if (status >= 500) console.error(err);
    res.status(status).json({ error: status >= 500 ? 'Internal server error' : err.message });
  };
  app.use(onError);

  return app;
}
