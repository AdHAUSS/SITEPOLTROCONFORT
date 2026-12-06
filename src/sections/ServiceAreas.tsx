import { MapPin } from 'lucide-react'
import Section, { H2 } from '../components/ui/Section'
import Button from '../components/ui/Button'
import { routes } from '../config/routes'
import { ctaHref } from '../lib/whatsapp'
// Onde atendemos (6 dez 2026): macrorregiões de atendimento definidas pela
// Sheila. Não listar cidades avulsas: a cobertura é por macrorregião e o
// frete é calculado pelo CEP no simulador. A expansão do ABCD é o próprio
// significado da sigla (Santo André, São Bernardo, São Caetano, Diadema).
const areas = [
  { t: 'São Paulo Capital', d: 'Capital e todos os bairros' },
  { t: 'ABCD', d: 'Santo André, São Bernardo, São Caetano e Diadema' },
  { t: 'Guarulhos', d: '' },
  { t: 'Osasco e Região', d: 'Osasco e cidades vizinhas' },
  { t: 'Jundiaí e Região', d: 'Jundiaí e cidades vizinhas' },
  { t: 'Baixada Santista', d: 'Litoral sul de São Paulo' },
]
export default function ServiceAreas() {
  return (
    <Section id="onde-atendemos">
      <H2>Onde Atendemos?</H2>
      <p data-reveal className="mt-6 max-w-2xl text-lg leading-relaxed text-navy/80">Entregamos, instalamos e orientamos o uso da poltrona em toda a nossa área de atendimento. O frete é calculado pelo CEP na simulação.</p>
      <ul className="mt-10 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {areas.map(({ t, d }, idx) => (
          <li key={t} data-reveal={idx * 80} className="flex h-full items-center gap-4 rounded-[2rem] bg-white p-6 shadow-[0_16px_32px_rgba(6,28,54,.08)]">
            <MapPin size={28} className="shrink-0 text-gold" />
            <span><strong className="block text-lg leading-snug">{t}</strong>{d && <span className="mt-1 block text-sm text-navy/70">{d}</span>}</span>
          </li>
        ))}
      </ul>
      <div data-reveal className="mt-8 text-center"><Button href={routes.simulator}>Simular Minha Locação</Button>
        <p className="mt-4 text-sm text-navy/70">Sua cidade não está na lista? <a href={ctaHref()} className="font-semibold text-navy underline hover:text-gold">Fale com a gente no WhatsApp</a>.</p>
      </div>
    </Section>
  )
}
