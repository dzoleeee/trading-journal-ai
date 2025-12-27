import { FastifyInstance } from 'fastify';
import { ScreenshotService } from '../../services/ScreenshotService';

const screenshotService = new ScreenshotService();

export async function registerScreenshotRoutes(app: FastifyInstance) {
  app.post('/api/trades/:id/screenshot', async (request, reply) => {
    const { id } = request.params as { id: string };
    const data = await request.file();
    if (!data) {
      reply.code(400).send({ error: 'File required' });
      return;
    }
    const buffer = await data.toBuffer();
    const filePath = await screenshotService.saveTradeScreenshot(Number(id), data.filename, buffer);
    reply.send({ id: Number(id), screenshotPath: filePath });
  });

  app.get('/api/trades/:id/screenshot', async (request, reply) => {
    const { id } = request.params as { id: string };
    const path = await screenshotService.getScreenshotPathForTrade(Number(id));
    if (!path) {
      reply.code(404).send({ error: 'Screenshot not found' });
      return;
    }
    reply.sendFile(path);
  });
}
