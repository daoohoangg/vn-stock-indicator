import type { RiskLevel, Tone } from './types'

export const formatNumber = (value: number): string =>
  new Intl.NumberFormat('vi-VN').format(value)

export const formatDateTime = (date: Date): string =>
  new Intl.DateTimeFormat('vi-VN', {
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'Asia/Ho_Chi_Minh'
  }).format(date)

export const riskClass = (risk: RiskLevel): string => {
  if (risk === 'Thấp') return 'risk-low'
  if (risk === 'Trung bình') return 'risk-mid'
  return 'risk-high'
}

export const toneClass = (tone: Tone): string => {
  if (tone === 'tich-cuc') return 'tone-positive'
  if (tone === 'tieu-cuc') return 'tone-negative'
  return 'tone-neutral'
}
