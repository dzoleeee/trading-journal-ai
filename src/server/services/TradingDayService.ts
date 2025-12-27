import { DayRepository } from '../repositories/DayRepository';

export class TradingDayService {
  private days = new DayRepository();

  async getOrCreateDayByDate(dateStr: string) {
    const date = new Date(dateStr);
    let day = await this.days.findByDate(date);
    if (!day) {
      day = await this.days.create(date);
    }
    return day;
  }

  async getDayWithTrades(dateStr: string) {
    const date = new Date(dateStr);
    return this.days.findByDate(date);
  }

  async listDays() {
    return this.days.list();
  }
}
