import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
const MONTHS = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']
const WD = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']
const sod = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
export default function RangeCalendar({ start, end, onChange }: { start: Date | null; end: Date | null; onChange: (s: Date | null, e: Date | null) => void }) {
  const today = sod(new Date())
  const [view, setView] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const total = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate()
  const cells = [...Array(view.getDay()).fill(null), ...Array.from({ length: total }, (_, i) => new Date(view.getFullYear(), view.getMonth(), i + 1))] as (Date | null)[]
  const pick = (d: Date) => (!start || end || d < start ? onChange(d, null) : onChange(start, d))
  const canPrev = view > new Date(today.getFullYear(), today.getMonth(), 1)
  const nav = (n: number) => setView(new Date(view.getFullYear(), view.getMonth() + n, 1))
  return (
    <div className="rounded-2xl border border-navy/10 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <button type="button" aria-label="Mês anterior" disabled={!canPrev} onClick={() => nav(-1)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-sand disabled:opacity-30"><ChevronLeft size={18} /></button>
        <strong className="font-display text-lg">{MONTHS[view.getMonth()]} {view.getFullYear()}</strong>
        <button type="button" aria-label="Próximo mês" onClick={() => nav(1)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-sand"><ChevronRight size={18} /></button>
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-center text-sm">
        {WD.map((w, i) => <span key={i} className="py-1 text-xs text-navy/50">{w}</span>)}
        {cells.map((d, i) => {
          if (!d) return <span key={i} />
          const t = d.getTime(), past = d < today
          const edge = (start && t === start.getTime()) || (end && t === end.getTime())
          const mid = start && end && t > start.getTime() && t < end.getTime()
          return <button key={i} type="button" disabled={past} aria-pressed={!!edge} aria-label={d.toLocaleDateString('pt-BR', { dateStyle: 'full' })} onClick={() => pick(d)}
            className={`mx-auto grid h-10 w-10 place-items-center rounded-full transition-colors ${edge ? 'bg-navy text-white' : mid ? 'bg-gold/30' : 'hover:bg-sand'} ${past ? 'text-navy/25' : ''}`}>{d.getDate()}</button>
        })}
      </div>
    </div>
  )
}
