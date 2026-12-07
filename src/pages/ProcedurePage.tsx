import { ArrowLeft, Check } from 'lucide-react'
import Button from '../components/ui/Button'
import { procedures } from '../data/procedures'
import { products } from '../data/products'
import { routes } from '../config/routes'
export default function ProcedurePage({ slug }: { slug: string }) {
  const p = procedures.find(x => x.slug === slug)
  if (!p) return <section className="px-5 pb-24 pt-32 text-center"><p>Página não encontrada.</p><a href="/#para-quem-e" className="underline">Ver para quem é</a></section>
  return (
    <section className="pb-24 pt-28 md:pt-32">
      <div className="mx-auto max-w-6xl px-5">
        <a href="/#para-quem-e" className="inline-flex items-center gap-2 text-sm text-ink hover:text-navy"><ArrowLeft size={16} />Para quem é</a>
        <h1 data-reveal className="engraved mt-8 max-w-3xl font-display text-4xl md:text-5xl">{p.headline}</h1>
        <p data-reveal="120" className="mt-5 max-w-2xl text-lg leading-relaxed text-navy/80">{p.intro}</p>
        <div data-reveal="200" className="mt-10 overflow-hidden rounded-[2rem]"><img src={p.image} alt={p.imageAlt} loading="lazy" style={{ objectPosition: p.pos }} className="aspect-[16/9] w-full object-cover md:aspect-[21/9]" /></div>
        <div className="mt-12 grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {p.paragraphs.map((t, i) => <p key={i} data-reveal={i * 100} className="mb-5 text-lg leading-relaxed text-navy/80">{t}</p>)}
            <ul data-reveal className="mt-8 space-y-2">{p.bullets.map((b, i) => <li key={i} className="flex gap-2"><Check size={18} className="mt-0.5 shrink-0 text-gold" />{b}</li>)}</ul>
            <p data-reveal className="mt-8 text-navy/80">A diferença entre os modelos é o tamanho — escolha o que cabe no seu espaço e no seu corpo.</p>
            <div data-reveal className="mt-6 grid gap-4 sm:grid-cols-2">
              {products.map(pr => (
                <a key={pr.slug} href={routes.model(pr.slug)} className="rounded-2xl border border-navy/10 bg-white/60 p-5 transition hover:border-gold hover:shadow-[0_8px_24px_rgba(6,28,54,.08)]">
                  <strong className="block font-display text-xl">{pr.name}</strong>
                  <span className="mt-1 block text-sm text-navy/70">{pr.description}</span>
                </a>
              ))}
            </div>
          </div>
          <aside>
            <div data-reveal className="rounded-[2rem] bg-navy p-7 text-white">
              <h2 className="font-display text-2xl">Simule sua locação</h2>
              <p className="mt-3 text-white/80">Escolha o modelo, o período e o endereço de entrega. O período mínimo é de 7 dias.</p>
              <div className="mt-6"><Button href={routes.simulator}>Simular Minha Locação</Button></div>
            </div>
            <div data-reveal="120" className="mt-8">
              <h2 className="font-display text-2xl">Dúvidas frequentes</h2>
              {p.faq.map((f, i) => (
                <details key={i} className="mt-4 rounded-2xl border border-navy/10 bg-white/60 px-5 py-4">
                  <summary className="cursor-pointer font-semibold">{f.q}</summary>
                  <p className="mt-2 text-navy/80">{f.a}</p>
                </details>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
