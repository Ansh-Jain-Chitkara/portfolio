import express, { type ErrorRequestHandler } from 'express';
import { getProfile, getProjects } from './github';
import { contactRouter } from './contact';

/** Builds the Express app (kept separate from server.ts so it can be tested without listening). */
export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  // Number of reverse proxies in front of us, so req.ip is the real client (rate limiting).
  // Compose sets 2: ngrok → nginx → backend (decisions/0010). Default 1 = nginx only.
  app.set('trust proxy', Number(process.env.TRUST_PROXY_HOPS ?? 1));
  app.use(express.json({ limit: '10kb' }));

  const api = express.Router();

  api.get('/health', (_req, res) => {
    res.json({ status: 'ok', uptimeSeconds: Math.round(process.uptime()) });
  });

  // P2-03: same shapes as frontend/src/services/projects/types.ts. Server cache absorbs GitHub limits;
  // a short browser cache avoids refetching on every navigation.
  api.get('/projects', async (_req, res) => {
    res.set('Cache-Control', 'public, max-age=300').json(await getProjects());
  });

  api.get('/profile', async (_req, res) => {
    res.set('Cache-Control', 'public, max-age=300').json(await getProfile());
  });

  // P2-04: contact form → validated, rate-limited, emailed via Gmail SMTP (decisions/0009).
  api.use('/contact', contactRouter());

  // Unknown /api routes → JSON 404 (never fall through to anything HTML-shaped).
  api.use((_req, res) => {
    res.status(404).json({ error: 'Not found' });
  });

  app.use('/api', api);

  const onError: ErrorRequestHandler = (err, _req, res, _next) => {
    const status = typeof err?.status === 'number' ? err.status : 500;
    // 4xx messages are safe to show; 5xx only when the error opts in with `expose = true`.
    const expose = status < 500 || err?.expose === true;
    if (status >= 500 && !expose) console.error(err);
    const message = err?.type === 'entity.parse.failed' ? 'Invalid JSON body.' : err.message;
    res.status(status).json({ error: expose ? message : 'Internal server error' });
  };
  app.use(onError);

  return app;
}
