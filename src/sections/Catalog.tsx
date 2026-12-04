import { Check } from 'lucide-react'
import Section, { H2 } from '../components/ui/Section'
import Button from '../components/ui/Button'
import Photo from '../components/ui/Photo'
import { products } from '../data/products'
import { images } from '../config/images'
import { ctaHref } from '../lib/whatsapp'
export default function Catalog() {
  const fit = images.productFit === 'cover' ? 'object-cover' : 'object-contain p-6'
  return (
    <Section id="poltronas">
      <H2>Nossas poltronas</H2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {products.map((p, i) => (
          <div key={p.slug} data-reveal={i * 120} className="h-full"><article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white transition duration-300 hover:-translate-y-1.5 shadow-[0_8px_24px_rgba(6,28,54,.06)] hover:shadow-[0_16px_36px_rgba(6,28,54,.14)]">
            <Photo src={p.gallery[0]} alt={p.name} label={p.name} className={`aspect-[4/3] w-full bg-sand/50 transition-transform duration-500 group-hover:scale-105 ${fit}`} />
            <div className="flex flex-1 flex-col bg-white p-6">
              <h3 className="font-display text-2xl">{p.name}{p.provisional && <span className="ml-2 align-middle font-sans text-xs text-sky">modelo ilustrativo</span>}</h3>
              <p className="mt-2 text-sm text-navy/70">{p.description}</p>
              <ul className="mt-4 space-y-2 text-sm">{p.features.map((f, k) => <li key={k} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-gold" />{f}</li>)}</ul>
              <div className="mt-auto flex flex-wrap gap-3 pt-6"><Button href={`#/poltronas/${p.slug}`} variant="dark">Conhecer Modelo</Button><Button href={ctaHref(`Olá! Quero simular a locação do ${p.name}.`)}>Simular Locação</Button></div>
            </div>
          </article></div>
        ))}
      </div>
    </Section>
  )
}
