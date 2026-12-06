import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import RangeCalendar from '../ui/RangeCalendar'
import Button from '../ui/Button'
import { commercial as c, MIN_RENTAL_DAYS } from '../../config/commercial'
import { brl, buildQuote, fmtCep, fmtDate, type Method } from '../../lib/quote'
import { ctaHref } from '../../lib/whatsapp'
import type { Product } from '../../data/products'
const methods: { id: Method; label: string }[] = [{ id: 'pix', label: 'Pix' }, { id: 'debit', label: 'Débito à vista' }, { id: 'credit', label: 'Crédito parcelado' }]
const H = ({ n, children }: { n: number; children: string }) => <h3 className="mb-3 flex items-center gap-3 font-display text-xl"><span className="grid h-7 w-7 place-items-center rounded-full bg-navy text-sm text-white">{n}</span>{children}</h3>
// Busca o endereço no ViaCEP (API pública e gratuita, sem chave): o CEP
// digitado é enviado ao viacep.com.br só para completar o endereço.
type ViaCepAddr = { street: string; district: string; city: string; state: string }
type AddrState = 'idle' | 'loading' | 'ok' | 'notfound' | 'error'
const inputCls = 'mt-1 w-full rounded-full border border-navy/20 bg-white px-5 py-3 outline-none focus:border-gold'
export default function ReservePanel({ models, title = 'Reserve este modelo' }: { models: Product[]; title?: string }) {
  const [sel, setSel] = useState<string | null>(models.length === 1 ? models[0].slug : null)
  const off = models.length > 1 ? 1 : 0
  const p = models.find(m => m.slug === sel)
  const [start, setStart] = useState<Date | null>(null), [end, setEnd] = useState<Date | null>(null)
  const [cep, setCep] = useState(''), [method, setMethod] = useState<Method>('pix'), [n, setN] = useState(c.payment.minInstallments)
  const [shortNotice, setShortNotice] = useState(false)
  const [num, setNum] = useState(''), [comp, setComp] = useState('')
  const [addr, setAddr] = useState<ViaCepAddr | null>(null)
  const [addrState, setAddrState] = useState<AddrState>('idle')
  const [manual, setManual] = useState({ street: '', district: '', city: '' })
  const cepDigits = cep.replace(/\D/g, '')
  useEffect(() => {
    if (cepDigits.length !== 8) { setAddr(null); setAddrState('idle'); return }
    let cancelled = false
    setAddrState('loading')
    fetch(`https://viacep.com.br/ws/${cepDigits}/json/`)
      .then(r => r.json())
      .then((d) => {
        if (cancelled) return
        if (!d || d.erro) { setAddr(null); setAddrState('notfound') } else {
          setAddr({ street: d.logradouro ?? '', district: d.bairro ?? '', city: d.localidade ?? '', state: d.uf ?? '' })
          setAddrState('ok')
        }
      })
      .catch(() => { if (!cancelled) { setAddr(null); setAddrState('error') } })
    return () => { cancelled = true }
  }, [cepDigits])
  const q = buildQuote({ slug: sel ?? '', start, end, cep, method, installments: n })
  const counts = Array.from({ length: c.payment.maxInstallments - c.payment.minInstallments + 1 }, (_, i) => c.payment.minInstallments + i)
  const payTxt = method === 'pix' ? `Pix (desconto de ${q.pct}%)` : method === 'debit' ? 'Débito à vista' : `Crédito em ${n}x${q.installment ? ` de ${brl(q.installment)}` : ''}`
  // Endereço final: ViaCEP quando achou; campos digitados quando não achou
  // (ou quando o CEP não tem rua cadastrada no ViaCEP).
  const street = addrState === 'ok' ? (addr?.street || manual.street) : manual.street
  const district = addrState === 'ok' ? (addr?.district || manual.district) : manual.district
  const city = addrState === 'ok' ? (addr && addr.city ? `${addr.city}${addr.state ? ` - ${addr.state}` : ''}` : manual.city) : manual.city
  const addressOk = street.trim() !== '' && district.trim() !== '' && city.trim() !== ''
  const canReserve = q.total !== null && num.trim() !== '' && addressOk
  // O que falta preencher (aviso em vermelho no resumo).
  const missing: string[] = []
  if (!p) missing.push('Escolha a poltrona')
  if (!start || !end) missing.push('Escolha o período da locação')
  else if (q.belowMinimum) missing.push(`Escolha um período de ao menos ${MIN_RENTAL_DAYS} dias`)
  if (cepDigits.length !== 8) missing.push('Informe o CEP de entrega')
  else if (q.outOfArea) missing.push('CEP fora da área de atendimento')
  else if (!addressOk) missing.push('Confira o endereço de entrega')
  if (num.trim() === '') missing.push('Informe o número da casa')
  const addressLine = addressOk ? `${street.trim()}, ${num.trim()}${comp.trim() ? ` - ${comp.trim()}` : ''} — ${district.trim()}, ${city.trim()}` : ''
  const msg = q.total === null ? '' : [`Olá! Quero reservar a poltrona ${p?.name}.`, `Período: ${fmtDate(start!)} a ${fmtDate(end!)} (${q.days} dias)`, `Entrega: ${addressLine} — CEP ${fmtCep(cep)} (aprox. ${q.km} km do centro de SP)`, `Diárias: ${q.days} x ${brl(q.daily)} = ${brl(q.rental!)}`, `Frete: ${brl(q.freight!)}`, `Pagamento: ${payTxt}`, `Total: ${brl(q.total)}`].join('\n')
  const row = 'flex justify-between gap-4 py-2'
  return (
    <div className="rounded-[2rem] border border-navy/10 bg-white/70 p-6 md:p-10">
      <div className="flex flex-wrap items-baseline justify-between gap-2"><h2 className="engraved font-display text-3xl">{title}</h2>{c.placeholder && <span className="rounded-full bg-sand px-3 py-1 text-sm text-ink">Valores fictícios, apenas demonstração</span>}</div>
      {models.length > 1 && <div data-reveal className="mt-8"><H n={1}>Escolha a poltrona</H><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{models.map(m => <button key={m.slug} type="button" aria-pressed={sel === m.slug} onClick={() => setSel(m.slug)} className={`relative flex items-center gap-4 rounded-2xl border p-3 text-left transition ${sel === m.slug ? 'border-gold bg-white shadow-lg ring-2 ring-gold' : 'border-navy/15 bg-white/50 hover:border-navy/40'}`}>{sel === m.slug && <span aria-hidden className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-gold text-navy shadow-md"><Check size={16} strokeWidth={3} /></span>}<img src={m.gallery[0]} alt="" className="h-16 w-20 rounded-xl bg-sand/60 object-cover" /><span><strong className="block font-display text-lg">{m.name}</strong><span className="text-sm text-navy/70">{brl(c.dailyRate[m.slug] ?? 0)} por dia</span></span></button>)}</div></div>}
      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div data-reveal data-from="left" className="flex flex-col">
          <H n={1 + off}>Período da locação</H>
          <div className="flex flex-1 flex-col">
            <RangeCalendar start={start} end={end} onChange={(s, e) => { setShortNotice(false); setStart(s); setEnd(e) }} onShortRange={() => setShortNotice(true)} />
          </div>
          <p className="pt-3 text-sm text-navy/70" aria-live="polite">{!start ? `Toque no dia de início da locação. Locação mínima de ${MIN_RENTAL_DAYS} dias.` : !end ? `Início em ${fmtDate(start)}. Agora toque no dia de término — no mínimo ${MIN_RENTAL_DAYS} dias depois do início.` : <>De {fmtDate(start)} a {fmtDate(end)}: <strong className="text-navy">{q.days} {q.days === 1 ? 'dia' : 'dias'} de locação</strong></>}</p>
          {shortNotice && <p role="alert" className="mt-2 text-sm font-semibold text-navy">A locação mínima é de {MIN_RENTAL_DAYS} dias. Escolha um término pelo menos {MIN_RENTAL_DAYS} dias depois do início.</p>}
          {q.belowMinimum && <p role="alert" className="mt-2 text-sm font-semibold text-navy">A locação mínima é de {MIN_RENTAL_DAYS} dias. Ajuste o período para continuar.</p>}
        </div>
        <div data-reveal data-from="right" className="flex flex-col">
          <div className="flex flex-col">
            <H n={2 + off}>Entrega</H>
            <label htmlFor="cep" className="text-sm text-navy/70">CEP do endereço de entrega</label>
            <input id="cep" inputMode="numeric" autoComplete="postal-code" placeholder="00000-000" value={fmtCep(cep)} onChange={e => { setCep(e.target.value); setManual({ street: '', district: '', city: '' }) }} className={inputCls} />
            <p className="mt-2 text-sm text-navy/70" aria-live="polite">{q.outOfArea ? 'CEP fora da área de atendimento (São Paulo e região).' : q.freight !== null ? `Cerca de ${q.km} km do ${c.shipping.origin}. Frete: ${brl(q.freight)}.` : 'Informe o CEP para calcular o frete.'}</p>
            {addrState === 'loading' && <p className="order-4 mt-2 text-sm text-navy/70 lg:order-5" aria-live="polite">Buscando endereço…</p>}
            {addrState === 'ok' && addr && (
              <div className="order-4 mt-3 rounded-2xl border border-navy/10 bg-white p-4 text-sm lg:order-5" aria-live="polite">
                <p className="font-semibold text-navy">Confira o endereço</p>
                <dl className="mt-2 space-y-1 text-navy/80">
                  <div className="flex gap-2"><dt className="w-14 shrink-0 text-navy/60">Rua</dt><dd className="min-w-0 flex-1">{addr.street || <input aria-label="Rua" placeholder="Digite a rua" value={manual.street} onChange={e => setManual({ ...manual, street: e.target.value })} className="w-full rounded-full border border-navy/20 px-3 py-1 outline-none focus:border-gold" />}</dd></div>
                  <div className="flex gap-2"><dt className="w-14 shrink-0 text-navy/60">Bairro</dt><dd className="min-w-0 flex-1">{addr.district || <input aria-label="Bairro" placeholder="Digite o bairro" value={manual.district} onChange={e => setManual({ ...manual, district: e.target.value })} className="w-full rounded-full border border-navy/20 px-3 py-1 outline-none focus:border-gold" />}</dd></div>
                  <div className="flex gap-2"><dt className="w-14 shrink-0 text-navy/60">Cidade</dt><dd className="min-w-0 flex-1">{addr.city ? `${addr.city}${addr.state ? ` - ${addr.state}` : ''}` : <input aria-label="Cidade e UF" placeholder="Cidade - UF" value={manual.city} onChange={e => setManual({ ...manual, city: e.target.value })} className="w-full rounded-full border border-navy/20 px-3 py-1 outline-none focus:border-gold" />}</dd></div>
                </dl>
              </div>
            )}
            {(addrState === 'notfound' || addrState === 'error') && (
              <div className="order-4 mt-3 rounded-2xl border border-navy/10 bg-white p-4 text-sm lg:order-5" aria-live="polite">
                <p className="font-semibold text-navy">Não encontramos esse CEP. Confira o número digitado ou complete o endereço abaixo.</p>
                <label htmlFor="m-street" className="mt-3 block text-navy/70">Rua</label>
                <input id="m-street" placeholder="Rua" value={manual.street} onChange={e => setManual({ ...manual, street: e.target.value })} className={inputCls} />
                <label htmlFor="m-district" className="mt-3 block text-navy/70">Bairro</label>
                <input id="m-district" placeholder="Bairro" value={manual.district} onChange={e => setManual({ ...manual, district: e.target.value })} className={inputCls} />
                <label htmlFor="m-city" className="mt-3 block text-navy/70">Cidade - UF</label>
                <input id="m-city" placeholder="Cidade - UF" value={manual.city} onChange={e => setManual({ ...manual, city: e.target.value })} className={inputCls} />
              </div>
            )}
            <div className="order-5 grid gap-4 pt-4 sm:grid-cols-2 lg:order-4">
              <div>
                <label htmlFor="num" className="text-sm text-navy/70">Número da casa</label>
                <input id="num" autoComplete="address-line2" placeholder="123" value={num} onChange={e => setNum(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label htmlFor="comp" className="text-sm text-navy/70">Complemento (opcional)</label>
                <input id="comp" placeholder="Apto, bloco, casa" value={comp} onChange={e => setComp(e.target.value)} className={inputCls} />
              </div>
            </div>
          </div>
          <div className="mt-auto pt-8">
            <H n={3 + off}>Pagamento</H>
            <div role="group" aria-label="Forma de pagamento" className="flex flex-wrap gap-2">
              {methods.map(m => <button key={m.id} type="button" aria-pressed={method === m.id} onClick={() => setMethod(m.id)} className={`rounded-full border px-4 py-2 text-sm transition-colors ${method === m.id ? 'border-navy bg-navy text-white' : 'border-navy/30 hover:border-navy'}`}>{m.label}{m.id === 'pix' && <span className="ml-2 text-sm text-gold">{q.pct}% off</span>}</button>)}
            </div>
            {method === 'credit' && <select aria-label="Número de parcelas" value={n} onChange={e => setN(Number(e.target.value))} className="mt-3 w-full rounded-full border border-navy/20 bg-white px-5 py-3">{counts.map(k => <option key={k} value={k}>{k}x{q.total !== null ? ` de ${brl((q.total) / k)}` : ''}</option>)}</select>}
            {method === 'credit' && <p className="mt-2 text-sm text-navy/70">Inclui taxa de parcelamento de {q.pct}%.</p>}
            {method === 'pix' && <p className="mt-2 text-sm text-navy/70">No Pix você ganha {q.pct}% de desconto.</p>}
          </div>
        </div>
      </div>
      <div data-reveal data-from="zoom" className="grain-light mt-10 rounded-3xl bg-navy p-6 text-white md:p-8">
        <h3 className="font-display text-xl">Resumo da reserva</h3>
        <dl className="mt-3 divide-y divide-white/10 text-sm">
          <div className={row}><dt>{p ? p.name : 'Poltrona'}{q.days && p ? ` · ${q.days} diárias` : ''}</dt><dd>{q.rental !== null ? brl(q.rental) : q.belowMinimum ? `mínimo de ${MIN_RENTAL_DAYS} dias` : p ? 'escolha o período' : 'escolha a poltrona'}</dd></div>
          <div className={row}><dt>Frete{q.band !== null ? ` (faixa ${q.band + 1})` : ''}</dt><dd>{q.freight !== null ? brl(q.freight) : 'informe o CEP'}</dd></div>
          <div className="hidden justify-between gap-4 py-2 lg:flex"><dt>Entrega</dt><dd className="text-right">{addressOk ? addressLine : q.freight !== null ? 'confirme o endereço' : 'informe o CEP'}</dd></div>
          {q.adjust !== 0 && <div className={row}><dt>{method === 'pix' ? `Desconto Pix (${q.pct}%)` : `Taxa de parcelamento (${q.pct}%)`}</dt><dd className={method === 'pix' ? 'text-gold' : ''}>{q.adjust < 0 ? '-' : '+'}{brl(Math.abs(q.adjust))}</dd></div>}
        </dl>
        <div className="mt-3 flex flex-col items-center border-t border-gold/40 pt-4 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
          <span className="font-display text-xl">Total</span>
          <strong className="mt-1 font-display text-3xl text-gold lg:mt-0">{q.total !== null ? brl(q.total) : '—'}</strong>
        </div>
        {method === 'credit' && q.installment && <p className="mt-1 text-center text-sm text-white/70 lg:text-right">{n}x de {brl(q.installment)}</p>}
        <div className="mt-6">
          {canReserve ? (
            <div className="flex justify-center lg:justify-start"><Button href={ctaHref(msg)}>Reservar pelo WhatsApp</Button></div>
          ) : (
            <div role="alert" className="rounded-2xl border border-red-300/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">
              <p className="font-semibold text-red-100">Falta preencher:</p>
              <ul className="mt-1 list-disc space-y-0.5 pl-5">{missing.map(m => <li key={m}>{m}</li>)}</ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
