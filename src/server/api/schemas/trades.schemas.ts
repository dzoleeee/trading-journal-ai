import { z } from 'zod';

export const createTradeBodySchema = z.object({
  tradeNumber: z.number().int(),
  entryPrice: z.number(),
  stopLoss: z.number(),
  takeProfit: z.number(),
  riskReward: z.number().optional(),
  lotSize: z.number(),
  pairSymbol: z.string(),
  direction: z.enum(['BUY', 'SELL']),
  screenshotPath: z.string().optional(),
  aiSummary: z.string().optional(),
});

export const updateTradeBodySchema = createTradeBodySchema.partial();
