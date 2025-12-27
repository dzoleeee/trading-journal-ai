import { prisma } from '../db/client';

export class TradeRepository {
  async create(tradingDayId: number, data: any) {
    return prisma.trade.create({
      data: { ...data, tradingDayId },
    });
  }

  async update(id: number, data: any) {
    return prisma.trade.update({
      where: { id },
      data,
    });
  }

  async delete(id: number) {
    await prisma.trade.delete({ where: { id } });
  }

  async findById(id: number) {
    return prisma.trade.findUnique({ where: { id } });
  }
}
