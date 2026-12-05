import { images } from '../config/images'
import Section, { H2 } from '../components/ui/Section'
export default function About() {
  return (
    <Section>
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div data-reveal data-from="left" className="relative">
          {/* Faixa azul da marca atrás do bloco, sumindo para a esquerda do
              site (PR #8). Não é uma faixa sólida: gradiente que nasce
              atrás do bloco (azul-marinho #1f3a5f) e some em transparente
              para a lateral esquerda, com borda orgânica arredondada.
              O html tem overflow-x: clip, então a faixa pode estender
              até a borda da tela sem criar rolagem horizontal. */}
          <div aria-hidden className="absolute -left-[60vw] right-[28%] top-1/2 h-[58%] -translate-y-1/2 rounded-r-full bg-gradient-to-r from-transparent via-[#1f3a5f]/15 to-[#1f3a5f]/50" />
          <div aria-hidden className="absolute -left-[60vw] right-[45%] top-[18%] h-[22%] -translate-y-1/2 rounded-r-full bg-gradient-to-r from-transparent via-[#d9b350]/0 to-[#d9b350]/25" />
          {/* Bloco claro atrás só da parte da foto (direita): o carro, que
              está no lado esquerdo da imagem com fundo transparente, sai
              do bloco para a esquerda, sobre a faixa azul. */}
          <div aria-hidden className="absolute bottom-[6%] right-0 top-[6%] w-[68%] rounded-[2.5rem] bg-white/70 shadow-[0_24px_48px_rgba(6,28,54,.10)]" />
          <img
            src={images.about.src}
            alt={images.about.alt}
            loading="lazy"
            className="relative z-10 h-auto w-full -translate-x-2 drop-shadow-[0_20px_28px_rgba(6,28,54,.18)] md:-translate-x-6"
          />
        </div>
        <div><H2>Muito além da locação de uma poltrona.</H2>
          <p data-reveal="150" data-from="right" className="mt-6 max-w-lg text-lg leading-relaxed text-navy/80">Oferecemos uma solução completa para proporcionar mais praticidade, conforto e tranquilidade durante o período de recuperação. Cuidamos da entrega, instalação e orientação de utilização para que você tenha mais comodidade nesse momento.</p></div>
      </div>
    </Section>
  )
}
