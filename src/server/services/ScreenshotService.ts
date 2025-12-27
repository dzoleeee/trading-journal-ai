import fs from 'fs';
import path from 'path';
import { config } from '../config/config';
import { TradeRepository } from '../repositories/TradeRepository';

export class ScreenshotService {
  private trades = new TradeRepository();

  async saveTradeScreenshot(tradeId: number, filename: string, data: Buffer) {
    const dir = path.join(config.uploadDir, String(tradeId));
    fs.mkdirSync(dir, { recursive: true });
    const filePath = path.join(dir, filename);
    fs.writeFileSync(filePath, data);

    await this.trades.update(tradeId, { screenshotPath: filePath });
    return filePath;
  }

  async getScreenshotPathForTrade(tradeId: number) {
    const trade = await this.trades.findById(tradeId);
    return trade?.screenshotPath ?? null;
  }
}
