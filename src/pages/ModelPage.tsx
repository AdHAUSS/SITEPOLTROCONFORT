import { useState } from 'react'
import { ArrowLeft, Check } from 'lucide-react'
import Button from '../components/ui/Button'
import { products } from '../data/products'
import { commercial } from '../config/commercial'
import { images } from '../config/images'
import { ctaHref } from '../lib/whatsapp'
const brl = (v: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: commercial.currency }).format(v)
export default function ModelPage({ slug }: { slug: string }) {
  const p = products.find(x => x.slug === slug)
  const [active, setActive] = useState(0)
  const [periodId, setPeriodId] = useState(commercial.periods[0].id)
  if (!p) return <section className="bg-white px-5 pb-24 pt-32 text-center"><p>Modelo não encontrado.</p><a href="#poltronas" className="underline">Ver todas as poltronas</a></section>
  const period = commercial.periods.find(x => x.id === periodId)!
  const price = commercial.prices[p.slug]?.[periodId] ?? 0
  const img = images.productFit === 'cover' ? 'object-cover' : 'object-contain p-6'
  const msg = `Olá! Quero reservar o ${p.name} pelo período de ${period.label}.`
  return (
    <section className="bg-white pb-28 pt-28 md:pt-32">
      <div className="mx-auto max-w-6xl px-5">
        <a href="#poltronas" className="inline-flex items-center gap-2 text-sm text-ink hover:text-navy"><ArrowLeft size={16} />Todas as poltronas</a>
        <div className="hero-in mt-8 grid gap-12 lg:grid-cols-2">
          <div>
            <div className="aspect-[4/3] overflow-hidden rounded-[2rem] bg-sand"><img src={p.gallery[active]} alt={`${p.name}, foto ${active + 1}`} className={`h-full w-full ${img}`} /></div>
            <div className="mt-4 grid grid-cols-4 gap-3">
              {p.gallery.map((g, i) => <button key={g} type="button" onClick={() => setActive(i)} aria-label={`Ver foto ${i + 1}`} aria-pressed={i === active} className={`aspect-[4/3] overflow-hidden rounded-2xl bg-sand ring-2 ${i === active ? 'ring-gold' : 'ring-transparent hover:ring-sky'}`}><img src={g} alt="" loading="lazy" className={`h-full w-full ${img.replace('p-6', 'p-2')}`} /></button>)}
            </div>
          </div>
          <div>
            <h1 className="font-display text-4xl md:text-5xl">{p.name}{p.provisional && <span className="ml-3 align-middle font-sans text-xs text-sky">modelo ilustrativo</span>}</h1>
            <p className="mt-5 text-lg leading-relaxed text-navy/80">{p.longDescription}</p>
            <ul className="mt-6 space-y-2">{p.features.map((f, i) => <li key={i} className="flex gap-2"><Check size={18} className="mt-0.5 shrink-0 text-gold" />{f}</li>)}</ul>
            <dl className="mt-8 divide-y divide-navy/10 rounded-2xl border border-navy/10 text-sm">{p.specs.map(s => <div key={s.label} className="flex justify-between gap-4 px-5 py-3"><dt className="text-navy/60">{s.label}</dt><dd>{s.value}</dd></div>)}</dl>
            <div className="mt-8 rounded-3xl bg-sand p-6">
              <h2 className="font-display text-2xl">Reservar este modelo</h2>
              <div role="group" aria-label="Período de locação" className="mt-4 flex flex-wrap gap-2">
                {commercial.periods.map(x => <button key={x.id} type="button" aria-pressed={x.id === periodId} onClick={() => setPeriodId(x.id)} className={`rounded-full border px-4 py-2 text-sm transition-colors ${x.id === periodId ? 'border-navy bg-navy text-white' : 'border-navy/30 hover:border-navy'}`}>{x.label}</button>)}
              </div>
              <p className="mt-4 text-sm text-navy/70">Valor para {period.label}: <strong className="text-navy">{price > 0 ? brl(price) : 'a confirmar'}</strong></p>
              <div className="mt-5"><Button href={ctaHref(msg)}>Reservar pelo WhatsApp</Button></div>
              <p className="mt-3 text-xs text-navy/60">Frete e forma de pagamento são confirmados no atendimento (texto provisório).</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
