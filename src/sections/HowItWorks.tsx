import Section, { H2 } from '../components/ui/Section'
const steps = ['Escolha sua poltrona.', 'Simule sua locação.', 'Receba e tenha sua poltrona instalada.', 'Utilize durante o período contratado e solicite a retirada.']
export default function HowItWorks() {
  return (
    <Section id="como-funciona">
      <H2>Como funciona</H2>
      <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
        {steps.map((s, i) => (
          <li key={s} className="border-t border-gold pt-5">
            <span className="font-display text-4xl text-gold">{i + 1}</span>
            <p className="mt-3 text-lg leading-snug">{s}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
