import Section, { H2 } from '../components/ui/Section'
import { reviews } from '../data/faq'
export default function Reviews() {
  const list = reviews.length ? reviews : [1, 2, 3].map(n => ({ name: `Nome do cliente ${n}`, text: 'Espaço reservado para avaliação real. Nenhum depoimento foi inventado.' }))
  return (
    <Section>
      <H2>O que dizem nossos clientes</H2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {list.map(r => <blockquote key={r.name} data-reveal className={`rounded-3xl bg-white/60 p-7 ${reviews.length ? 'border border-navy/10' : 'border border-dashed border-sky'}`}><p className="text-navy/80">{r.text}</p><footer className="mt-4 text-sm font-semibold">{r.name}</footer></blockquote>)}
      </div>
    </Section>
  )
}
