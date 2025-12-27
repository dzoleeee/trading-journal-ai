import { prisma } from '../db/client';

export class DayRepository {
  async findByDate(date: Date) {
    return prisma.tradingDay.findUnique({
      where: { date },
      include: { trades: true },
    });
  }

  async create(date: Date, notes?: string) {
    return prisma.tradingDay.create({
      data: { date, notes },
    });
  }

  async list() {
    return prisma.tradingDay.findMany({
      orderBy: { date: 'desc' },
      include: { _count: { select: { trades: true } } },
    });
  }
}
