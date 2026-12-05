import { images } from '../config/images'
import Section, { H2 } from '../components/ui/Section'
export default function About() {
  return (
    <Section>
      <div className="grid items-center gap-12 md:grid-cols-2">
        {/* PR #10: sombra por drop-shadow (filtro), não box-shadow.
            O box-shadow do PR #9 desenhava um retângulo atrás da imagem
            inteira, inclusive na parte transparente à esquerda. O
            drop-shadow segue o formato dos pixels opacos: sombra só
            onde tem foto/van, nada onde está transparente. As bordas
            arredondadas já vêm na própria imagem nova. */}
        {/* PR #11: a animação de rolagem agora está na própria imagem
            (data-reveal no <img>), não só no contêiner — ela surge
            ao entrar na tela, como as imagens das outras seções. */}
        <div className="relative">
          <img
            data-reveal
            data-from="left"
            src={images.about.src}
            alt={images.about.alt}
            loading="lazy"
            className="h-auto w-full drop-shadow-[0_20px_24px_rgba(6,28,54,.20)]"
          />
        </div>
        <div><H2>Muito além da locação de uma poltrona.</H2>
          <p data-reveal="150" data-from="right" className="mt-6 max-w-lg text-lg leading-relaxed text-navy/80">Oferecemos uma solução completa para proporcionar mais praticidade, conforto e tranquilidade durante o período de recuperação. Cuidamos da entrega, instalação e orientação de utilização para que você tenha mais comodidade nesse momento.</p></div>
      </div>
    </Section>
  )
}
