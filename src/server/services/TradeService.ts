import { TradingDayService } from './TradingDayService';
import { TradeRepository } from '../repositories/TradeRepository';

export class TradeService {
  private days = new TradingDayService();
  private trades = new TradeRepository();

  async createTradeForDate(dateStr: string, data: any) {
    const day = await this.days.getOrCreateDayByDate(dateStr);
    return this.trades.create(day.id, data);
  }

  async updateTrade(id: number, data: any) {
    return this.trades.update(id, data);
  }

  async deleteTrade(id: number) {
    await this.trades.delete(id);
  }

  async getTradeById(id: number) {
    return this.trades.findById(id);
  }
}
