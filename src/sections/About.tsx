import { images } from '../config/images'
import Section, { H2 } from '../components/ui/Section'
export default function About() {
  return (
    <Section>
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div data-reveal data-from="left" className={`aspect-[4/3] overflow-hidden rounded-[2.5rem] bg-white/70 ${images.about.fit === 'contain' ? 'p-8' : ''}`}><img src={images.about.src} alt={images.about.alt} loading="lazy" className={`h-full w-full ${images.about.fit === 'cover' ? 'object-cover' : 'object-contain'}`} /></div>
        <div><H2>Muito além da locação de uma poltrona.</H2>
          <p data-reveal="150" data-from="right" className="mt-6 max-w-lg text-lg leading-relaxed text-navy/80">Oferecemos uma solução completa para proporcionar mais praticidade, conforto e tranquilidade durante o período de recuperação. Cuidamos da entrega, instalação e orientação de utilização para que você tenha mais comodidade nesse momento.</p></div>
      </div>
    </Section>
  )
}
