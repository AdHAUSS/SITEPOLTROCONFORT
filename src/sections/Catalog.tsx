import { Check } from 'lucide-react'
import Section, { H2 } from '../components/ui/Section'
import Button from '../components/ui/Button'
import Photo from '../components/ui/Photo'
import { products } from '../data/products'
import { ctaHref } from '../lib/whatsapp'
export default function Catalog() {
  return (
    <Section id="poltronas" tone="sand">
      <H2>Nossas poltronas</H2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {products.map(p => (
          <article key={p.slug} className="flex flex-col border border-navy/10 bg-white shadow-[0_8px_24px_rgba(6,28,54,.06)]">
            <Photo src={p.image} alt={p.name} label={p.name} className="h-64 w-full bg-white object-contain p-6" />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-2xl">{p.name}{p.provisional && <span className="ml-2 align-middle text-xs font-sans text-sky">modelo ilustrativo</span>}</h3>
              <p className="mt-2 text-sm text-navy/70">{p.description}</p>
              <ul className="mt-4 space-y-2 text-sm">{p.features.map((f, i) => <li key={i} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-gold" />{f}</li>)}</ul>
              <div className="mt-auto flex flex-wrap gap-3 pt-6"><Button href={`#poltronas`} variant="dark">Conhecer Modelo</Button><Button href={ctaHref(`Olá! Quero simular a locação do ${p.name}.`)}>Simular Locação</Button></div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
