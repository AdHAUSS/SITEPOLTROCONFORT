import type { CSSProperties } from 'react'
import Section, { H2 } from '../components/ui/Section'
const steps = ['Escolha sua poltrona.', 'Simule sua locação.', 'Receba e tenha sua poltrona instalada.', 'Utilize durante o período contratado e solicite a retirada.']
export default function HowItWorks() {
  return (
    <Section id="como-funciona">
      <div className="no-reveal-mobile">
      <H2>Como Locar</H2>
      <div data-reveal className="tl relative mt-14">
        <span aria-hidden className="absolute bottom-7 left-7 top-7 w-px bg-navy/15 md:hidden" />
        <span aria-hidden className="tl-y absolute bottom-7 left-7 top-7 w-px bg-gold md:hidden" />
        <span aria-hidden className="absolute left-7 right-[calc(25%-1.75rem)] top-7 hidden h-px bg-navy/15 md:block" />
        <span aria-hidden className="tl-x absolute left-7 right-[calc(25%-1.75rem)] top-7 hidden h-px bg-gold md:block" />
        <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
          {steps.map((s, i) => (
            <li key={s} className="tl-step flex items-start gap-5 md:block" style={{ '--i': i } as CSSProperties}>
              <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border border-gold bg-sand font-display text-2xl">{i + 1}</span>
              <p className="pt-3 text-lg leading-snug md:mt-5 md:pt-0">{s}</p>
            </li>
          ))}
        </ol>
      </div>
      </div>
    </Section>
  )
}
