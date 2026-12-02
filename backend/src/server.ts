import { createApp } from './app';
import { verifyMailer } from './mailer';

const port = Number(process.env.PORT ?? 3000);
const server = createApp().listen(port, () => {
  console.log(`backend listening on :${port}`);
  void verifyMailer();
});

// Docker sends SIGTERM on stop; finish in-flight requests, then exit.
for (const signal of ['SIGTERM', 'SIGINT'] as const) {
  process.on(signal, () => {
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), 10_000).unref();
  });
}
