import { Truck, Sparkles, ClipboardCheck } from 'lucide-react'
import { images } from '../config/images'
import Button from '../components/ui/Button'
import { routes } from '../config/routes'
const trust = [{ i: Truck, t: 'Entrega e instalação' }, { i: Sparkles, t: 'Poltronas higienizadas' }, { i: ClipboardCheck, t: 'Orientação de utilização' }]
const d = (ms: number) => ({ animationDelay: `${ms}ms` })
export default function Hero() {
  const { src, alt, fit } = images.hero
  return (
    <section id="inicio" className="grain-light overflow-hidden rounded-b-[2.5rem] bg-navy pb-24 pt-32 text-white md:rounded-b-[4rem] md:pb-32 md:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h1 className="hero-in font-display text-4xl leading-[1.1] md:text-6xl">Mais conforto e praticidade durante sua recuperação.</h1>
          <p className="hero-in mt-6 max-w-xl text-lg text-white/80" style={d(150)}>Locação de poltronas pós-cirúrgicas com sistema LIFT, entrega, instalação e orientação de uso em São Paulo e região.</p>
          <div className="hero-in mt-9 flex flex-wrap gap-4" style={d(300)}><Button href={routes.simulator}>Simular Minha Locação</Button><Button href="#poltronas" variant="light">Conhecer as Poltronas</Button></div>
          <ul className="hero-in mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/80" style={d(450)}>{trust.map(({ i: I, t }) => <li key={t} className="flex items-center gap-2"><I size={18} className="text-gold" />{t}</li>)}</ul>
        </div>
        <figure className="hero-in mx-auto w-full max-w-md" style={d(250)}>
          <div style={{ transform: 'translateY(calc(var(--py, 0) * 1px))' }} className={`aspect-[4/5] overflow-hidden rounded-b-[2rem] rounded-t-full border border-gold/70 bg-ink/40 ${fit === 'contain' ? 'px-8 pt-16' : ''}`}>
            <img src={src} alt={alt} className={`h-full w-full ${fit === 'cover' ? 'object-cover' : 'object-contain object-bottom drop-shadow-[0_24px_30px_rgba(0,0,0,.45)]'}`} />
          </div>
          {fit === 'contain' && <figcaption className="mt-3 text-center text-sm text-white/80">Sistema LIFT: levantar com o mínimo de esforço</figcaption>}
        </figure>
      </div>
    </section>
  )
}
