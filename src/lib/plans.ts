export const FREE_MINUTES = 10
export const FREE_RULE = 'once per phone'

export const PLANS: Array<{ id: string; name: string; minutes: number; price: number; days: number; badge?: string; note?: string }> = [
  { id: 'mini', name: 'Mini', minutes: 15, price: 3000, days: 14, note: 'About 30 voice notes' },
  { id: 'starter', name: 'Starter', minutes: 60, price: 10000, days: 30 },
  { id: 'plus', name: 'Plus', minutes: 180, price: 25000, days: 45, badge: 'Best value' },
  { id: 'pro', name: 'Pro', minutes: 400, price: 45000, days: 60 },
]

export const formatNaira = (amount: number) => `₦${amount.toLocaleString('en-NG')}`

export const formatHours = (minutes: number) => {
  if (minutes < 60) return `${minutes} minutes`
  const hours = Math.round((minutes / 60) * 10) / 10
  return `${hours} ${hours === 1 ? 'hour' : 'hours'}`
}
