import Fastify from 'fastify';
import multipart from '@fastify/multipart';
import cors from '@fastify/cors';
import { config } from './config/config';
import { logger } from './utils/logging';
import { registerDayRoutes } from './api/routes/days.routes';
import { registerTradeRoutes } from './api/routes/trades.routes';
import { registerScreenshotRoutes } from './api/routes/screenshots.routes';

async function buildServer() {
  const app = Fastify({ logger: false });

  await app.register(cors, { origin: true });
  await app.register(multipart);

  await registerDayRoutes(app);
  await registerTradeRoutes(app);
  await registerScreenshotRoutes(app);

  return app;
}

async function start() {
  try {
    const app = await buildServer();
    await app.listen({ port: config.port, host: '0.0.0.0' });
    logger.info(`Server listening on port ${config.port}`);
  } catch (err) {
    logger.error(err);
    process.exit(1);
  }
}

start();
