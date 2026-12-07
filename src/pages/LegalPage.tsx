import { ArrowLeft } from 'lucide-react'
import { legalPages } from '../data/legal'
// Páginas legais (PR #21): /privacidade, /termos e /cancelamento.
// O conteúdo fica em src/data/legal.ts, para a Sheila revisar o texto
// num só lugar. Rota desconhecida cai na privacidade.
export default function LegalPage({ slug }: { slug: string }) {
  const page = legalPages[slug] ?? legalPages.privacidade
  return (
    <section className="pb-24 pt-28 md:pt-32">
      <div className="mx-auto max-w-3xl px-5">
        <a href="/" className="inline-flex items-center gap-2 text-sm text-ink hover:text-navy"><ArrowLeft size={16} />Voltar ao início</a>
        <h1 data-reveal className="engraved mt-8 font-display text-4xl md:text-5xl">{page.title}</h1>
        <p className="mt-3 text-sm text-navy/60">Última atualização: 07 de dezembro de 2026</p>
        <p data-reveal="120" className="mt-6 text-lg leading-relaxed text-navy/80">{page.intro}</p>
        {page.sections.map(s => (
          <div key={s.h} data-reveal className="mt-10">
            <h2 className="font-display text-2xl text-navy">{s.h}</h2>
            {s.paragraphs.map((p, i) => <p key={i} className="mt-3 leading-relaxed text-navy/80">{p}</p>)}
          </div>
        ))}
      </div>
    </section>
  )
}
