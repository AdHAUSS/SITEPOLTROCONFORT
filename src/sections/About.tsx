import relax from '../assets/poltrona-relax.webp'
import Section, { H2 } from '../components/ui/Section'
export default function About() {
  return (
    <Section>
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="bg-sand px-8 pt-10"><img src={relax} alt="Paciente reclinada em poltrona com apoio para as pernas" loading="lazy" className="mx-auto -mb-6 w-full max-w-sm" /></div>
        <div><H2>Muito além da locação de uma poltrona.</H2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-navy/80">Oferecemos uma solução completa para proporcionar mais praticidade, conforto e tranquilidade durante o período de recuperação. Cuidamos da entrega, instalação e orientação de utilização para que você tenha mais comodidade nesse momento.</p></div>
      </div>
    </Section>
  )
}
