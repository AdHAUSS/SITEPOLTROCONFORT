import { Truck, Sparkles, ClipboardCheck } from 'lucide-react'
import hero from '../assets/hero-lift.webp'
import Button from '../components/ui/Button'
import { ctaHref } from '../lib/whatsapp'
const trust = [{ i: Truck, t: 'Entrega e instalação' }, { i: Sparkles, t: 'Poltronas higienizadas' }, { i: ClipboardCheck, t: 'Orientação de utilização' }]
export default function Hero() {
  return (
    <section id="inicio" className="bg-navy pb-20 pt-32 text-white md:pb-28 md:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="hero-in">
          <h1 className="font-display text-4xl leading-[1.1] md:text-6xl">Mais conforto e praticidade durante sua recuperação.</h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">Locação de poltronas pós-cirúrgicas com sistema LIFT, entrega, instalação e orientação de uso em São Paulo e região.</p>
          <div className="mt-9 flex flex-wrap gap-4"><Button href={ctaHref()}>Simular Minha Locação</Button><Button href="#poltronas" variant="light">Conhecer as Poltronas</Button></div>
          <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/80">{trust.map(({ i: I, t }) => <li key={t} className="flex items-center gap-2"><I size={18} className="text-gold" />{t}</li>)}</ul>
        </div>
        <figure className="hero-in relative border border-gold/70 bg-ink/40 px-6 pt-10 lg:-mr-2" style={{ animationDelay: '.15s' }}>
          <img src={hero} alt="Paciente se levantando com apoio do sistema LIFT de uma poltrona" className="mx-auto -mb-10 max-h-[28rem] w-auto drop-shadow-[0_24px_30px_rgba(0,0,0,.45)]" />
          <figcaption className="absolute left-4 top-3 text-xs text-sky">Sistema LIFT: levantar com o mínimo de esforço</figcaption>
        </figure>
      </div>
    </section>
  )
}
