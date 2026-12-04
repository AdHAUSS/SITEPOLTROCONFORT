import { Sparkles, Truck, Wrench, ClipboardCheck, Zap, CalendarClock } from 'lucide-react'
import Section, { H2 } from '../components/ui/Section'
const items = [
  { i: Sparkles, t: 'Higienização e sanitização' }, { i: Truck, t: 'Entrega no endereço' }, { i: Wrench, t: 'Instalação e posicionamento' },
  { i: ClipboardCheck, t: 'Orientação de utilização' }, { i: Zap, t: 'Atendimento ágil' }, { i: CalendarClock, t: 'Flexibilidade na locação' },
]
export default function Differentials() {
  return (
    <Section id="diferenciais" tone="navy">
      <H2 dark>Diferenciais Poltroconfort</H2>
      <ul className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ i: I, t }) => <li key={t} className="flex items-center gap-4 bg-navy p-7"><I className="shrink-0 text-gold" size={26} strokeWidth={1.5} /><span className="text-lg">{t}</span></li>)}
      </ul>
    </Section>
  )
}
