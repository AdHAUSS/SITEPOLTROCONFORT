import { useState } from 'react'
import RangeCalendar from '../ui/RangeCalendar'
import Button from '../ui/Button'
import { commercial as c, MIN_RENTAL_DAYS } from '../../config/commercial'
import { brl, buildQuote, fmtCep, fmtDate, type Method } from '../../lib/quote'
import { ctaHref } from '../../lib/whatsapp'
import type { Product } from '../../data/products'
const methods: { id: Method; label: string }[] = [{ id: 'pix', label: 'Pix' }, { id: 'debit', label: 'Débito à vista' }, { id: 'credit', label: 'Crédito parcelado' }]
const H = ({ n, children }: { n: number; children: string }) => <h3 className="mb-3 flex items-center gap-3 font-display text-xl"><span className="grid h-7 w-7 place-items-center rounded-full bg-navy text-sm text-white">{n}</span>{children}</h3>
export default function ReservePanel({ models, title = 'Reserve este modelo' }: { models: Product[]; title?: string }) {
  const [sel, setSel] = useState<string | null>(models.length === 1 ? models[0].slug : null)
  const off = models.length > 1 ? 1 : 0
  const p = models.find(m => m.slug === sel)
  const [start, setStart] = useState<Date | null>(null), [end, setEnd] = useState<Date | null>(null)
  const [cep, setCep] = useState(''), [method, setMethod] = useState<Method>('pix'), [n, setN] = useState(c.payment.minInstallments)
  const [shortNotice, setShortNotice] = useState(false)
  const q = buildQuote({ slug: sel ?? '', start, end, cep, method, installments: n })
  const counts = Array.from({ length: c.payment.maxInstallments - c.payment.minInstallments + 1 }, (_, i) => c.payment.minInstallments + i)
  const payTxt = method === 'pix' ? `Pix (desconto de ${q.pct}%)` : method === 'debit' ? 'Débito à vista' : `Crédito em ${n}x${q.installment ? ` de ${brl(q.installment)}` : ''}`
  const msg = q.total === null ? '' : [`Olá! Quero reservar a poltrona ${p?.name}.`, `Período: ${fmtDate(start!)} a ${fmtDate(end!)} (${q.days} dias)`, `CEP de entrega: ${fmtCep(cep)} (aprox. ${q.km} km do centro de SP)`, `Diárias: ${q.days} x ${brl(q.daily)} = ${brl(q.rental!)}`, `Frete: ${brl(q.freight!)}`, `Pagamento: ${payTxt}`, `Total: ${brl(q.total)}`].join('\n')
  const row = 'flex justify-between gap-4 py-2'
  return (
    <div className="rounded-[2rem] border border-navy/10 bg-white/70 p-6 md:p-10">
      <div className="flex flex-wrap items-baseline justify-between gap-2"><h2 className="engraved font-display text-3xl">{title}</h2>{c.placeholder && <span className="rounded-full bg-sand px-3 py-1 text-sm text-ink">Valores fictícios, apenas demonstração</span>}</div>
      {models.length > 1 && <div data-reveal className="mt-8"><H n={1}>Escolha a poltrona</H><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{models.map(m => <button key={m.slug} type="button" aria-pressed={sel === m.slug} onClick={() => setSel(m.slug)} className={`flex items-center gap-4 rounded-2xl border p-3 text-left transition ${sel === m.slug ? 'border-gold bg-white shadow-md' : 'border-navy/15 bg-white/50 hover:border-navy/40'}`}><img src={m.gallery[0]} alt="" className="h-16 w-20 rounded-xl bg-sand/60 object-cover" /><span><strong className="block font-display text-lg">{m.name}</strong><span className="text-sm text-navy/70">{brl(c.dailyRate[m.slug] ?? 0)} por dia</span></span></button>)}</div></div>}
      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div data-reveal data-from="left">
          <H n={1 + off}>Período da locação</H>
          <RangeCalendar start={start} end={end} onChange={(s, e) => { setShortNotice(false); setStart(s); setEnd(e) }} onShortRange={() => setShortNotice(true)} />
          <p className="mt-3 text-sm text-navy/70" aria-live="polite">{!start ? `Toque no dia de início da locação. Locação mínima de ${MIN_RENTAL_DAYS} dias.` : !end ? `Início em ${fmtDate(start)}. Agora toque no dia de término — no mínimo ${MIN_RENTAL_DAYS} dias depois do início.` : <>De {fmtDate(start)} a {fmtDate(end)}: <strong className="text-navy">{q.days} {q.days === 1 ? 'dia' : 'dias'} de locação</strong></>}</p>
          {shortNotice && <p role="alert" className="mt-2 text-sm font-semibold text-navy">A locação mínima é de {MIN_RENTAL_DAYS} dias. Escolha um término pelo menos {MIN_RENTAL_DAYS} dias depois do início.</p>}
          {q.belowMinimum && <p role="alert" className="mt-2 text-sm font-semibold text-navy">A locação mínima é de {MIN_RENTAL_DAYS} dias. Ajuste o período para continuar.</p>}
        </div>
        <div data-reveal data-from="right" className="space-y-8">
          <div>
            <H n={2 + off}>Entrega</H>
            <label htmlFor="cep" className="text-sm text-navy/70">CEP do endereço de entrega</label>
            <input id="cep" inputMode="numeric" autoComplete="postal-code" placeholder="00000-000" value={fmtCep(cep)} onChange={e => setCep(e.target.value)} className="mt-1 w-full rounded-full border border-navy/20 bg-white px-5 py-3 outline-none focus:border-gold" />
            <p className="mt-2 text-sm text-navy/70" aria-live="polite">{q.outOfArea ? 'CEP fora da área de atendimento (São Paulo e região).' : q.freight !== null ? `Cerca de ${q.km} km do ${c.shipping.origin}. Frete: ${brl(q.freight)}.` : 'Informe o CEP para calcular o frete.'}</p>
          </div>
          <div>
            <H n={3 + off}>Pagamento</H>
            <div role="group" aria-label="Forma de pagamento" className="flex flex-wrap gap-2">
              {methods.map(m => <button key={m.id} type="button" aria-pressed={method === m.id} onClick={() => setMethod(m.id)} className={`rounded-full border px-4 py-2 text-sm transition-colors ${method === m.id ? 'border-navy bg-navy text-white' : 'border-navy/30 hover:border-navy'}`}>{m.label}{m.id === 'pix' && <span className="ml-2 text-sm text-gold">{q.pct}% off</span>}</button>)}
            </div>
            {method === 'credit' && <select aria-label="Número de parcelas" value={n} onChange={e => setN(Number(e.target.value))} className="mt-3 w-full rounded-full border border-navy/20 bg-white px-5 py-3">{counts.map(k => <option key={k} value={k}>{k}x{q.total !== null ? ` de ${brl((q.total) / k)}` : ''}</option>)}</select>}
            {method === 'credit' && <p className="mt-2 text-sm text-navy/70">Inclui taxa de parcelamento de {q.pct}%.</p>}
            {method === 'pix' && <p className="mt-2 text-sm text-navy/70">No Pix você ganha {q.pct}% de desconto, o mesmo valor da taxa do parcelamento.</p>}
          </div>
        </div>
      </div>
      <div data-reveal data-from="zoom" className="grain-light mt-10 rounded-3xl bg-navy p-6 text-white md:p-8">
        <h3 className="font-display text-xl">Resumo da reserva</h3>
        <dl className="mt-3 divide-y divide-white/10 text-sm">
          <div className={row}><dt>{p ? p.name : 'Poltrona'}{q.days && p ? `: ${q.days} × ${brl(q.daily)}` : ''}</dt><dd>{q.rental !== null ? brl(q.rental) : q.belowMinimum ? `mínimo de ${MIN_RENTAL_DAYS} dias` : p ? 'escolha o período' : 'escolha a poltrona'}</dd></div>
          <div className={row}><dt>Frete{q.band !== null ? ` (faixa ${q.band + 1}, a cada ${c.shipping.stepKm} km)` : ''}</dt><dd>{q.freight !== null ? brl(q.freight) : 'informe o CEP'}</dd></div>
          {q.adjust !== 0 && <div className={row}><dt>{method === 'pix' ? `Desconto Pix (${q.pct}%)` : `Taxa de parcelamento (${q.pct}%)`}</dt><dd className={method === 'pix' ? 'text-gold' : ''}>{q.adjust < 0 ? '-' : '+'}{brl(Math.abs(q.adjust))}</dd></div>}
        </dl>
        <div className="mt-3 flex items-end justify-between border-t border-gold/40 pt-4"><span>Total</span><strong className="font-display text-3xl text-gold">{q.total !== null ? brl(q.total) : '—'}</strong></div>
        {method === 'credit' && q.installment && <p className="mt-1 text-right text-sm text-white/70">{n}x de {brl(q.installment)}</p>}
        <div className="mt-6">{q.total !== null ? <Button href={ctaHref(msg)}>Reservar pelo WhatsApp</Button> : <p className="text-sm text-white/70">Complete poltrona, datas e CEP para liberar a reserva. A locação mínima é de {MIN_RENTAL_DAYS} dias.</p>}</div>
      </div>
    </div>
  )
}
