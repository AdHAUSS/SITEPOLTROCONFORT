import { Sparkles, Truck, Wrench, ClipboardCheck, Zap, CalendarClock } from 'lucide-react'
import Section, { H2 } from '../components/ui/Section'
const items = [
  { i: Sparkles, t: 'Higienização e sanitização' }, { i: Truck, t: 'Entrega no endereço' }, { i: Wrench, t: 'Instalação e posicionamento' },
  { i: ClipboardCheck, t: 'Orientação de utilização' }, { i: Zap, t: 'Atendimento ágil' }, { i: CalendarClock, t: 'Flexibilidade na locação' },
]
export default function Differentials() {
  return (
    <Section id="diferenciais">
      <div className="grain-light rounded-[2.5rem] bg-navy p-8 text-white md:p-14"><H2 dark>Diferenciais Poltroconfort</H2>
      <ul className="mt-14 grid auto-rows-fr items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ i: I, t }, n) => <li key={t} data-reveal={n * 80} className="group flex h-full min-h-[112px] items-center gap-4 rounded-2xl border border-white/10 p-7 hover:bg-ink/50"><I className="shrink-0 text-gold transition-transform duration-300 group-hover:scale-110" size={26} strokeWidth={1.5} /><span className="text-lg leading-snug">{t}</span></li>)}
      </ul></div>
    </Section>
  )
}
