import { Check } from 'lucide-react'
import Section, { H2 } from '../components/ui/Section'
import Button from '../components/ui/Button'
import Photo from '../components/ui/Photo'
import { products } from '../data/products'
import { images } from '../config/images'
import { routes } from '../config/routes'
export default function Catalog() {
  const fit = images.productFit === 'cover' ? 'object-cover' : 'object-contain p-6'
  return (
    <Section id="poltronas" contentVisibility={false}>
      <div className="no-reveal-mobile">
      <H2>Nossas Poltronas</H2>
      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {products.map((p, i) => (
          <div key={p.slug} data-reveal={i * 70} className="h-full"><article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white transition duration-300 hover:-translate-y-1.5 shadow-[0_8px_24px_rgba(6,28,54,.06)] hover:shadow-[0_16px_36px_rgba(6,28,54,.14)]">
            <Photo src={p.gallery[0]} alt={p.name} label={p.name} className={`aspect-[3/4] w-full bg-sand/50 transition-transform duration-500 group-hover:scale-105 ${fit}`} />
            <div className="flex flex-1 flex-col bg-white p-6">
              <h3 className="font-display text-2xl">{p.name}</h3>
              <p className="mt-2 text-sm text-navy/70">{p.description}</p>
              <ul className="mt-4 space-y-2 text-sm">{p.features.map((f, k) => <li key={k} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-navy" />{f}</li>)}</ul>
              <div className="mt-auto flex flex-col items-stretch gap-3 pt-6"><Button href={routes.model(p.slug)} variant="dark" className="w-full">Conhecer Modelo</Button><Button href={routes.reserve(p.slug)} className="w-full">Simular Locação</Button></div>
            </div>
          </article></div>
        ))}
      </div>
      </div>
    </Section>
  )
}
