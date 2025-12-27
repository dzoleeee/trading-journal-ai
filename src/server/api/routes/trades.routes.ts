import { FastifyInstance } from 'fastify';
import { TradeService } from '../../services/TradeService';
import { createTradeBodySchema, updateTradeBodySchema } from '../schemas/trades.schemas';

const tradeService = new TradeService();

export async function registerTradeRoutes(app: FastifyInstance) {
  app.post('/api/days/:date/trades', async (request, reply) => {
    const { date } = request.params as { date: string };
    const parseResult = createTradeBodySchema.safeParse(request.body);
    if (!parseResult.success) {
      reply.code(400).send({ error: 'Invalid body' });
      return;
    }
    const trade = await tradeService.createTradeForDate(date, parseResult.data);
    reply.code(201).send(trade);
  });

  app.get('/api/trades/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const trade = await tradeService.getTradeById(Number(id));
    if (!trade) {
      reply.code(404).send({ error: 'Trade not found' });
      return;
    }
    reply.send(trade);
  });

  app.put('/api/trades/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const parseResult = updateTradeBodySchema.safeParse(request.body);
    if (!parseResult.success) {
      reply.code(400).send({ error: 'Invalid body' });
      return;
    }
    const updated = await tradeService.updateTrade(Number(id), parseResult.data);
    reply.send(updated);
  });

  app.delete('/api/trades/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    await tradeService.deleteTrade(Number(id));
    reply.code(204).send();
  });
}
