import { commercial as c, MIN_RENTAL_DAYS } from '../config/commercial'
export type Method = 'pix' | 'debit' | 'credit'
const r2 = (v: number) => Math.round(v * 100) / 100
export const brl = (v: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: c.currency }).format(v)
export const fmtDate = (d: Date) => d.toLocaleDateString('pt-BR')
export const fmtCep = (v: string) => { const d = v.replace(/\D/g, '').slice(0, 8); return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d }
// Contagem de dias por UTC (ano/mês/dia, sem hora): não erra 1 dia na virada
// de horário de verão nem em datas passadas. Início e término contam como diárias.
export const countDays = (s: Date, e: Date) => Math.round((Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) - Date.UTC(s.getFullYear(), s.getMonth(), s.getDate())) / 86400000) + (c.rental.inclusiveEnd ? 1 : 0)
export const belowMinimumDays = (days: number | null) => days !== null && days < MIN_RENTAL_DAYS
// PLACEHOLDER: distância fictícia a partir do prefixo do CEP. Faixas aceitas:
// Grande SP (01000–09999), Baixada Santista (11000–11999) e Jundiaí e região
// (13200–13299) — as macrorregiões da seção "Onde Atendemos?". Fora delas,
// o CEP cai em "fora da área de atendimento".
// Ponto de integração: trocar por geolocalização real do CEP (distância ao centro de SP).
export function estimateDistanceKm(digits: string): number | null {
  const p = Number(digits.slice(0, 5))
  if (digits.length !== 8) return null
  const inRange = (p >= 1000 && p <= 9999) || (p >= 11000 && p <= 11999) || (p >= 13200 && p <= 13299)
  if (!inRange) return null
  return Math.min(c.shipping.maxKm, Math.round((p - 1000) / 150))
}
export function buildQuote(i: { slug: string; start: Date | null; end: Date | null; cep: string; method: Method; installments: number }) {
  const days = i.start && i.end ? countDays(i.start, i.end) : null
  const daily = c.dailyRate[i.slug] ?? 0
  const belowMinimum = belowMinimumDays(days)
  // Período abaixo da locação mínima (5 dias): não há total válido.
  const rental = days && !belowMinimum && i.slug in c.dailyRate ? r2(days * daily) : null
  const digits = i.cep.replace(/\D/g, '')
  const km = estimateDistanceKm(digits)
  const outOfArea = digits.length === 8 && km === null
  const band = km === null ? null : Math.floor(km / c.shipping.stepKm)
  const freight = band === null ? null : r2(c.shipping.baseFee + band * c.shipping.feePerStep)
  const pct = c.payment.machineFeePercent
  let sub: number | null = null, adjust = 0, total: number | null = null, installment: number | null = null
  if (rental !== null && freight !== null) {
    sub = r2(rental + freight)
    adjust = i.method === 'pix' ? -r2(sub * pct / 100) : i.method === 'credit' ? r2(sub * pct / 100) : 0
    total = r2(sub + adjust)
    if (i.method === 'credit') installment = r2(total / i.installments)
  }
  return { days, daily, rental, km, band, outOfArea, freight, sub, adjust, total, installment, pct, belowMinimum, minDays: MIN_RENTAL_DAYS }
}
