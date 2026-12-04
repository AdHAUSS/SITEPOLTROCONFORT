import Section from '../components/ui/Section'
import Button from '../components/ui/Button'
import { routes } from '../config/routes'
export default function FinalCta() {
  return (
    <Section>
      <div data-reveal data-from="zoom" className="grain-light rounded-[2.5rem] border border-gold/70 bg-navy px-6 text-white py-16 text-center md:py-20">
        <h2 className="mx-auto max-w-2xl font-display text-3xl md:text-5xl">Conte com a Poltroconfort durante sua recuperação.</h2>
        <p className="mx-auto mt-5 max-w-xl text-white/80">Encontre a solução ideal para ter mais conforto e praticidade durante o período de locação.</p>
        <div className="mt-9"><Button href={routes.simulator}>Simular Minha Locação</Button></div>
      </div>
    </Section>
  )
}
