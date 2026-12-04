import { ChevronDown } from 'lucide-react'
import Section, { H2 } from '../components/ui/Section'
import { faq } from '../data/faq'
export default function Faq() {
  return (
    <Section id="duvidas" tone="sand">
      <div className="mx-auto max-w-3xl"><H2>Dúvidas frequentes</H2>
        <div className="mt-10 divide-y divide-navy/15 border-y border-navy/15">
          {faq.map(f => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">{f.q}<ChevronDown className="shrink-0 transition-transform group-open:rotate-180" /></summary>
              <p className="mt-3 text-navy/80">{f.a}{f.provisional && <span className="ml-2 text-xs text-ink">(texto provisório)</span>}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  )
}
