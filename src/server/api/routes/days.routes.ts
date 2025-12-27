import { FastifyInstance } from 'fastify';
import { TradingDayService } from '../../services/TradingDayService';
import { createDayBodySchema } from '../schemas/days.schemas';

const dayService = new TradingDayService();

export async function registerDayRoutes(app: FastifyInstance) {
  app.get('/api/days', async (_request, reply) => {
    const days = await dayService.listDays();
    reply.send({ days });
  });

  app.post('/api/days', async (request, reply) => {
    const parseResult = createDayBodySchema.safeParse(request.body);
    if (!parseResult.success) {
      reply.code(400).send({ error: 'Invalid body' });
      return;
    }
    const { date, notes } = parseResult.data;
    const day = await dayService.getOrCreateDayByDate(date);
    if (notes !== undefined) {
      // notes not yet persisted separately; can be extended later
    }
    reply.code(201).send(day);
  });

  app.get('/api/days/:date', async (request, reply) => {
    const { date } = request.params as { date: string };
    const day = await dayService.getDayWithTrades(date);
    if (!day) {
      reply.code(404).send({ error: 'Day not found' });
      return;
    }
    reply.send(day);
  });
}
