import type { ActionType, IndicatorSet, SignalScore } from '../types'

export const combineSignals = (
  signal: SignalScore,
  indicator: IndicatorSet,
  price: number
): {
  action: ActionType
  confidence: number
  stopLoss: string
  takeProfit: string
} => {
  const weighted = Math.round(signal.technical * 0.6 + signal.news * 0.4)
  let action: ActionType = 'Hold'
  if (weighted > 65) action = 'Buy'
  else if (weighted < 40) action = 'Sell'

  const atrBand = indicator.atr || 0.04
  const stopLoss =
    action === 'Buy' ? price * (1 - atrBand) : price * (1 + atrBand)
  const takeProfit =
    action === 'Buy' ? price * (1 + atrBand * 1.5) : price * (1 - atrBand * 1.5)

  return {
    action,
    confidence: weighted,
    stopLoss: Math.round(stopLoss).toString(),
    takeProfit: Math.round(takeProfit).toString()
  }
}
