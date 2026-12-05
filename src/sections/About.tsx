import { images } from '../config/images'
import Section, { H2 } from '../components/ui/Section'
export default function About() {
  return (
    <Section>
      <div className="grid items-center gap-12 md:grid-cols-2">
        {/* PR #9: sem faixa azul e sem card branco — a faixa ficou um
            retângulo sólido feio no print. Só a foto, com bordas
            arredondadas e sombra suave para dar volume. A parte
            transparente à esquerda da foto deixa a van sobre o fundo
            areia do site, sem fundo branco por trás. */}
        <div data-reveal data-from="left" className="relative">
          <img
            src={images.about.src}
            alt={images.about.alt}
            loading="lazy"
            className="h-auto w-full rounded-[2.5rem] shadow-[0_24px_48px_rgba(6,28,54,.16)]"
          />
        </div>
        <div><H2>Muito além da locação de uma poltrona.</H2>
          <p data-reveal="150" data-from="right" className="mt-6 max-w-lg text-lg leading-relaxed text-navy/80">Oferecemos uma solução completa para proporcionar mais praticidade, conforto e tranquilidade durante o período de recuperação. Cuidamos da entrega, instalação e orientação de utilização para que você tenha mais comodidade nesse momento.</p></div>
      </div>
    </Section>
  )
}
