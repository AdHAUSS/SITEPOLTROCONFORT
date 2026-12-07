import Section from '../components/ui/Section'
import Button from '../components/ui/Button'
import { routes } from '../config/routes'
import { ctaHref } from '../lib/whatsapp'
export default function FinalCta() {
  return (
    // id="contato" (PR #54): o menu tem "Contato" → /#contato, mas esta
    // seção não tinha id — o clique caía no fallback e voltava para o
    // topo da página, em vez de descer até aqui.
    <Section id="contato">
      <div data-reveal data-from="zoom" className="grain-light rounded-[2.5rem] border border-gold/70 bg-navy px-6 text-white py-16 text-center md:py-20">
        <h2 className="mx-auto max-w-3xl font-display text-3xl md:text-5xl">Sua Recuperação Com Mais Conforto Começa Agora.</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/80">Poltronas higienizadas, com entrega, instalação e orientação de uso em São Paulo e região. Escolha o modelo ideal para o seu pós-operatório.</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"><Button href={routes.simulator} className="px-9 py-4 text-base">Simular Minha Locação</Button><Button href={ctaHref('Olá! Gostaria de falar sobre a locação de uma poltrona.')} variant="light" className="px-9 py-4 text-base">Falar no WhatsApp</Button></div>
      </div>
    </Section>
  )
}
