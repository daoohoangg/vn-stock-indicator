export type RiskLevel = 'Thấp' | 'Trung bình' | 'Cao'
export type Tone = 'tich-cuc' | 'trung-tinh' | 'tieu-cuc'
export type ActionType = 'Buy' | 'Sell' | 'Hold'

export interface MarketPulse {
  vnIndex: number
  change: number
  turnover: number
  breadth: { up: number; down: number; flat: number }
  sentiment: string
  theme: string
  note: string
  intradayRange: string
}

export interface Advice {
  ticker: string
  name: string
  sector: string
  price: number
  change: number
  action: ActionType
  target: string
  upside: number
  timeframe: 'Trong ngày' | '1-2 tuần' | '1-3 tháng'
  conviction: number
  risk: RiskLevel
  stopLoss: string
  takeProfit: string
  thesis: string
  catalysts: string[]
}

export interface NewsItem {
  title: string
  impact: string
  time: string
  source: string
  summary: string
  tone: Tone
}

export interface WatchItem {
  ticker: string
  note: string
  entry: string
  focus: string
}

export interface IntegrationNote {
  title: string
  detail: string
}

export interface ScheduleSlot {
  time: string
  action: string
}

export interface FilterState {
  search: string
  sector: string
  risk: string
  timeframe: string
}

export interface PricePoint {
  ts: string
  open: number
  high: number
  low: number
  close: number
  volume: number
}

export interface IndicatorSet {
  ma20: number
  ma50: number
  rsi14: number
  macd: number
  macdSignal: number
  bbUpper: number
  bbLower: number
  atr: number
}

export interface SignalScore {
  direction: 'up' | 'down' | 'flat'
  confidence: number
  technical: number
  news: number
}

export interface RecommendationPayload {
  ticker: string
  action: ActionType
  confidence: number
  stopLoss: string
  takeProfit: string
  rationale: string
  horizon: 'Trong ngày' | '1-2 tuần' | '1-3 tháng'
}
