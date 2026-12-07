import { commercial as c, MIN_RENTAL_DAYS, MAX_RENTAL_DAYS } from '../config/commercial'
export type Method = 'pix' | 'debit' | 'credit'
const r2 = (v: number) => Math.round(v * 100) / 100
export const brl = (v: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: c.currency }).format(v)
export const fmtDate = (d: Date) => d.toLocaleDateString('pt-BR')
export const fmtCep = (v: string) => { const d = v.replace(/\D/g, '').slice(0, 8); return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d }
// Contagem de dias por UTC (ano/mês/dia, sem hora): não erra 1 dia na virada
// de horário de verão nem em datas passadas. Início e término contam como diárias.
export const countDays = (s: Date, e: Date) => Math.round((Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) - Date.UTC(s.getFullYear(), s.getMonth(), s.getDate())) / 86400000) + (c.rental.inclusiveEnd ? 1 : 0)
export const belowMinimumDays = (days: number | null) => days !== null && days < MIN_RENTAL_DAYS
export const aboveMaximumDays = (days: number | null) => days !== null && days > MAX_RENTAL_DAYS
// Preço da locação pela tabela de planos: o valor depende só dos dias,
// igual para todas as poltronas. Entre dois planos, interpola linearmente
// e arredonda para reais inteiros. Ex.: 8 dias → R$ 483 (entre 7 dias/R$ 450
// e 10 dias/R$ 550); 12 dias → R$ 570; 25 dias → R$ 675.
export function rentalTotal(days: number): number {
  const plans = c.rental.plans
  if (days <= plans[0].days) return plans[0].total
  for (let i = 1; i < plans.length; i++) {
    if (days <= plans[i].days) {
      const a = plans[i - 1], b = plans[i]
      return Math.round(a.total + (days - a.days) / (b.days - a.days) * (b.total - a.total))
    }
  }
  return plans[plans.length - 1].total
}
// CEP: só verifica se está dentro da área de atendimento (macrorregiões da
// seção "Onde Atendemos?"). O frete NÃO é calculado no site — o operador
// calcula ao receber a reserva pelo WhatsApp.
export function isInServiceArea(digits: string): boolean | null {
  if (digits.length !== 8) return null
  const p = Number(digits.slice(0, 5))
  return (p >= 1000 && p <= 9999) || (p >= 11000 && p <= 11999) || (p >= 13200 && p <= 13299)
}
export function buildQuote(i: { start: Date | null; end: Date | null; cep: string; method: Method; installments: number }) {
  const days = i.start && i.end ? countDays(i.start, i.end) : null
  const belowMinimum = belowMinimumDays(days)
  const aboveMaximum = aboveMaximumDays(days)
  // Sem período válido (abaixo de 7 ou acima de 30 dias): não há total.
  const rental = days && !belowMinimum && !aboveMaximum ? rentalTotal(days) : null
  const daily = rental !== null && days ? r2(rental / days) : null
  const digits = i.cep.replace(/\D/g, '')
  const outOfArea = digits.length === 8 && isInServiceArea(digits) === false
  // O valor é o mesmo em qualquer forma de pagamento (Pix sem desconto,
  // crédito em até 3x sem juros). Total = só a locação; o frete é calculado
  // pelo operador ao receber a reserva.
  const total = rental
  const installment = i.method === 'credit' && total !== null ? r2(total / i.installments) : null
  return { days, daily, rental, total, installment, outOfArea, belowMinimum, aboveMaximum, minDays: MIN_RENTAL_DAYS, maxDays: MAX_RENTAL_DAYS }
}
