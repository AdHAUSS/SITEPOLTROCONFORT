import Section, { H2 } from '../components/ui/Section'
const steps = ['Escolha sua poltrona.', 'Simule sua locação.', 'Receba e tenha sua poltrona instalada.', 'Utilize durante o período contratado e solicite a retirada.']
export default function HowItWorks() {
  return (
    <Section id="como-funciona">
      <H2>Como funciona</H2>
      <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
        {steps.map((s, i) => (
          <li key={s} data-reveal={i * 150}>
            <span className="grid h-14 w-14 place-items-center rounded-full border border-gold bg-sand font-display text-2xl">{i + 1}</span>
            <p className="mt-5 text-lg leading-snug">{s}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
