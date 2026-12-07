import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { MIN_RENTAL_DAYS, MAX_RENTAL_DAYS } from '../../config/commercial'
import { countDays } from '../../lib/quote'
const MONTHS = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']
const WD = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']
const sod = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
export default function RangeCalendar({ start, end, onChange, onShortRange }: { start: Date | null; end: Date | null; onChange: (s: Date | null, e: Date | null) => void; onShortRange?: (d: Date) => void }) {
  const today = sod(new Date())
  const [view, setView] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const total = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate()
  const cells = [...Array(view.getDay()).fill(null), ...Array.from({ length: total }, (_, i) => new Date(view.getFullYear(), view.getMonth(), i + 1))] as (Date | null)[]
  // Locação de 7 a 30 dias: o término precisa ser no mínimo início + 6 dias
  // e no máximo início + 29 dias.
  const minEnd = start ? addDays(start, MIN_RENTAL_DAYS - 1) : null
  const maxEnd = start ? addDays(start, MAX_RENTAL_DAYS - 1) : null
  const pick = (d: Date) => {
    if (!start || end || d < start) { onChange(d, null); return }
    if (countDays(start, d) < MIN_RENTAL_DAYS) { onShortRange?.(d); return }
    if (countDays(start, d) > MAX_RENTAL_DAYS) return
    onChange(start, d)
  }
  const canPrev = view > new Date(today.getFullYear(), today.getMonth(), 1)
  const nav = (n: number) => setView(new Date(view.getFullYear(), view.getMonth() + n, 1))
  return (
    <div className="flex flex-1 flex-col rounded-2xl border border-navy/10 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <button type="button" aria-label="Mês anterior" disabled={!canPrev} onClick={() => nav(-1)} className="grid h-12 w-12 place-items-center rounded-full hover:bg-sand disabled:opacity-30"><ChevronLeft size={20} /></button>
        <strong className="font-display text-lg">{MONTHS[view.getMonth()]} {view.getFullYear()}</strong>
        <button type="button" aria-label="Próximo mês" onClick={() => nav(1)} className="grid h-12 w-12 place-items-center rounded-full hover:bg-sand"><ChevronRight size={20} /></button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-sm sm:gap-2">
        {WD.map((w, i) => <span key={i} className="py-1 text-sm text-navy/70">{w}</span>)}
      </div>
      <div className="mt-1 grid flex-1 auto-rows-fr grid-cols-7 gap-1 text-center text-sm sm:gap-2">
        {cells.map((d, i) => {
          if (!d) return <span key={i} />
          const t = d.getTime(), past = d < today
          const edge = (start && t === start.getTime()) || (end && t === end.getTime())
          const mid = start && end && t > start.getTime() && t < end.getTime()
          // Dias entre o início e o término mínimo ficam indisponíveis: escolher
          // um deles daria menos que a locação mínima de 7 dias. Dias depois do
          // término máximo também: dariam mais que a locação máxima de 30 dias.
          const tooShort = !end && minEnd !== null && d > start! && d < minEnd
          const tooLong = !end && maxEnd !== null && d > maxEnd
          const disabled = past || tooShort || tooLong
          const label = d.toLocaleDateString('pt-BR', { dateStyle: 'full' }) + (tooShort ? ` (abaixo da locação mínima de ${MIN_RENTAL_DAYS} dias)` : tooLong ? ` (acima da locação máxima de ${MAX_RENTAL_DAYS} dias)` : '')
          return <button key={i} type="button" disabled={disabled} aria-pressed={!!edge} aria-label={label} onClick={() => pick(d)}
            className={`mx-auto grid h-9 w-9 place-items-center self-center rounded-full text-sm transition-colors sm:h-11 sm:w-11 sm:text-base lg:h-12 lg:w-12 ${edge ? 'bg-navy text-white' : mid ? 'bg-gold/30' : 'hover:bg-sand'} ${past || tooShort || tooLong ? 'text-navy/30' : ''}`}>{d.getDate()}</button>
        })}
      </div>
      <p className="mt-3 text-sm text-navy/70">Locação de {MIN_RENTAL_DAYS} a {MAX_RENTAL_DAYS} dias.</p>
    </div>
  )
}
