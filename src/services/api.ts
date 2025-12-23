import { adviceList, marketPulse, newsItems } from '../mockData'
import {
  type Advice,
  type IndicatorSet,
  type MarketPulse,
  type NewsItem,
  type PricePoint,
  type SignalScore
} from '../types'
import { combineSignals } from './signalEngine'

const buildHistory = (base: number): PricePoint[] => {
  const days = 20
  return Array.from({ length: days }, (_, idx) => {
    const offset = days - idx
    const close = base * (1 + (idx - days / 2) * 0.002)
    const high = close * 1.01
    const low = close * 0.99
    return {
      ts: new Date(Date.now() - offset * 86_400_000).toISOString(),
      open: (close * 0.995) | 0,
      high: Math.round(high),
      low: Math.round(low),
      close: Math.round(close),
      volume: Math.round(1_200_000 * (1 + idx * 0.02))
    }
  })
}

const baseIndicators: IndicatorSet = {
  ma20: 0,
  ma50: 0,
  rsi14: 52,
  macd: 0.8,
  macdSignal: 0.6,
  bbUpper: 0,
  bbLower: 0,
  atr: 0.04
}

export const getPriceHistory = async (symbol: string): Promise<PricePoint[]> => {
  const mock = adviceList.find((item) => item.ticker === symbol)
  return buildHistory(mock?.price ?? 50_000)
}

export const getSignals = async (symbol: string): Promise<SignalScore> => {
  const base = adviceList.find((item) => item.ticker === symbol)?.conviction ?? 60
  return {
    direction: base > 55 ? 'up' : 'flat',
    confidence: base,
    technical: Math.min(100, base + 8),
    news: Math.max(30, base - 10)
  }
}

export const getMarketPulse = async (): Promise<MarketPulse> => marketPulse

export const getNewsFeed = async (symbols?: string[]): Promise<NewsItem[]> => {
  if (!symbols?.length) return newsItems
  return newsItems.filter((item) => symbols.some((sym) => item.impact.includes(sym)))
}

export const getRecommendations = async (symbols?: string[]): Promise<Advice[]> => {
  const base = symbols?.length
    ? adviceList.filter((item) => symbols.includes(item.ticker))
    : adviceList

  return base.map((item) => {
    const signals = combineSignals(
      {
        direction: item.change >= 0 ? 'up' : 'down',
        confidence: item.conviction,
        technical: Math.min(100, item.conviction + 5),
        news: Math.max(30, item.conviction - 8)
      },
      { ...baseIndicators, ma20: item.price * 0.99, ma50: item.price * 0.96 },
      item.price
    )

    return {
      ...item,
      action: signals.action,
      conviction: signals.confidence,
      stopLoss: signals.stopLoss,
      takeProfit: signals.takeProfit
    }
  })
}
