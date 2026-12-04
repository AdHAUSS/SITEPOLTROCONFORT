import Section, { H2 } from '../components/ui/Section'
import Photo from '../components/ui/Photo'
export default function Spotlight() {
  return (
    <Section tone="sand">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <Photo alt="Ambiente residencial com poltrona" label="ambiente residencial elegante com poltrona LIFT" className="min-h-[22rem] border border-gold/70" />
        <div><H2>Seu conforto merece atenção em cada detalhe.</H2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-navy/80">Da entrega à retirada, a Poltroconfort acompanha você com praticidade, cuidado e atenção.</p></div>
      </div>
    </Section>
  )
}
