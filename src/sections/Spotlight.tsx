import Section, { H2 } from '../components/ui/Section'
import { images } from '../config/images'
export default function Spotlight() {
  return (
    <Section>
      <div className="grid items-center gap-12 md:grid-cols-2">
        <img data-reveal data-from="left" src={images.spotlight.src} alt={images.spotlight.alt} loading="lazy" className={`aspect-[7/5] w-full rounded-[2.5rem] border border-gold/70 ${images.spotlight.fit === 'cover' ? 'object-cover' : 'object-contain'}`} />
        <div><H2>Seu conforto merece atenção em cada detalhe.</H2>
          <p data-reveal="150" data-from="right" className="mt-6 max-w-md text-lg leading-relaxed text-navy/80">Da entrega à retirada, a Poltroconfort acompanha você com praticidade, cuidado e atenção.</p></div>
      </div>
    </Section>
  )
}
