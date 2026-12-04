import { useState } from 'react'
import { ArrowLeft, Check } from 'lucide-react'
import Button from '../components/ui/Button'
import ReservePanel from '../components/reserve/ReservePanel'
import { products } from '../data/products'
import { commercial } from '../config/commercial'
import { images } from '../config/images'
import { brl } from '../lib/quote'
export default function ModelPage({ slug }: { slug: string }) {
  const p = products.find(x => x.slug === slug)
  const [active, setActive] = useState(0)
  if (!p) return <section className="px-5 pb-24 pt-32 text-center"><p>Modelo não encontrado.</p><a href="#poltronas" className="underline">Ver todas as poltronas</a></section>
  const img = images.productFit === 'cover' ? 'object-cover' : 'object-contain p-6'
  return (
    <section className="pb-24 pt-28 md:pt-32">
      <div className="mx-auto max-w-6xl px-5">
        <a href="#poltronas" className="inline-flex items-center gap-2 text-sm text-ink hover:text-navy"><ArrowLeft size={16} />Todas as poltronas</a>
        <div className="mt-8 grid gap-12 lg:grid-cols-2">
          <div data-reveal data-from="left">
            <div className="aspect-[4/3] overflow-hidden rounded-[2rem] bg-white/70"><img src={p.gallery[active]} alt={`${p.name}, foto ${active + 1}`} className={`h-full w-full ${img}`} /></div>
            <div className="mt-4 grid grid-cols-4 gap-3">
              {p.gallery.map((g, i) => <button key={g} type="button" onClick={() => setActive(i)} aria-label={`Ver foto ${i + 1}`} aria-pressed={i === active} className={`aspect-[4/3] overflow-hidden rounded-2xl bg-white/70 ring-2 ${i === active ? 'ring-gold' : 'ring-transparent hover:ring-sky'}`}><img src={g} alt="" loading="lazy" className={`h-full w-full ${img.replace('p-6', 'p-2')}`} /></button>)}
            </div>
          </div>
          <div>
            <h1 data-reveal className="engraved font-display text-4xl md:text-5xl">{p.name}{p.provisional && <span className="ml-3 align-middle font-sans text-xs text-sky">modelo ilustrativo</span>}</h1>
            <p data-reveal="120" data-from="right" className="mt-5 text-lg leading-relaxed text-navy/80">{p.longDescription}</p>
            <ul data-reveal="220" className="mt-6 space-y-2">{p.features.map((f, i) => <li key={i} className="flex gap-2"><Check size={18} className="mt-0.5 shrink-0 text-gold" />{f}</li>)}</ul>
            <dl data-reveal="320" className="mt-8 divide-y divide-navy/10 rounded-2xl border border-navy/10 bg-white/60 text-sm">{p.specs.map(s => <div key={s.label} className="flex justify-between gap-4 px-5 py-3"><dt className="text-navy/60">{s.label}</dt><dd>{s.value}</dd></div>)}</dl>
            <div data-reveal="420" className="mt-8 flex flex-wrap items-center gap-5"><Button href="#reserva">Reservar este modelo</Button><span className="text-sm text-navy/70">Diária a partir de <strong className="text-navy">{brl(commercial.dailyRate[p.slug] ?? 0)}</strong></span></div>
          </div>
        </div>
        <div id="reserva" className="mt-16"><ReservePanel models={[p]} /></div>
      </div>
    </section>
  )
}
