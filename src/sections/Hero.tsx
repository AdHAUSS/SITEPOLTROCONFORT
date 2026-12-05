import { useEffect, useState } from 'react'
import { Truck, Sparkles, ClipboardCheck, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { images } from '../config/images'
import Button from '../components/ui/Button'
import { routes } from '../config/routes'
const trust = [{ i: Truck, t: 'Entrega e instalação' }, { i: Sparkles, t: 'Poltronas higienizadas' }, { i: ClipboardCheck, t: 'Orientação de utilização' }]
const d = (ms: number) => ({ animationDelay: `${ms}ms` })
const INTERVAL_MS = 6000
export default function Hero() {
  const slides = images.heroSlides
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  useEffect(() => { setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches) }, [])
  // Troca automática suave (fade), pausada ao passar o mouse/foco, sem
  // movimento para quem prefere. Público pós-cirúrgico e idoso: 6 s por
  // banner, sem deslizamento rápido.
  useEffect(() => {
    if (paused || reducedMotion || slides.length < 2) return
    const t = setInterval(() => setActive(a => (a + 1) % slides.length), INTERVAL_MS)
    return () => clearInterval(t)
  }, [paused, reducedMotion, slides.length])
  const go = (i: number) => setActive(((i % slides.length) + slides.length) % slides.length)
  const slide = slides[active]
  return (
    <section id="inicio" aria-roledescription="carrossel" aria-label="Banners da Poltroconfort" className="relative overflow-hidden rounded-b-[2.5rem] bg-navy text-white md:rounded-b-[4rem]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {/* Fotos em tela cheia, com fade entre elas. objectPosition vem de
          images.heroSlides (pos): topo da foto preservado, para a cabeça
          dos modelos não ser cortada em telas largas. */}
      {slides.map((s, i) => (
        <div key={s.src} aria-hidden={i !== active} className={`absolute inset-0 transition-opacity duration-1000 ${i === active ? 'opacity-100' : 'opacity-0'}`}>
          <img src={s.src} alt="" fetchPriority={i === 0 ? 'high' : undefined} loading={i === 0 ? 'eager' : 'lazy'} style={{ objectPosition: s.pos }} className={`h-full w-full object-cover ${s.flip ? '-scale-x-100' : ''}`} />
          {/* Gradiente azul da marca: forte à esquerda (texto), transparente à direita (foto) */}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#061c36] via-[#061c36]/85 to-[#061c36]/15 md:via-[#061c36]/70 md:to-[#061c36]/5" />
        </div>
      ))}
      <div className="relative z-10 mx-auto flex min-h-[620px] max-w-6xl items-center px-5 pb-28 pt-32 md:min-h-[640px] md:pb-32 md:pt-40">
        {/* key={active} reinicia a animação de entrada a cada banner */}
        <div key={active}>
          <h1 className="hero-in max-w-xl font-display text-4xl leading-[1.1] md:text-6xl">{slide.headline}</h1>
          <p className="hero-in mt-6 max-w-xl text-lg text-white/85" style={d(150)}>{slide.sub}</p>
          <div className="hero-in mt-9 flex flex-wrap gap-4" style={d(300)}><Button href={routes.simulator}>Simular Minha Locação</Button><Button href="#poltronas" variant="light">Conhecer as Poltronas</Button></div>
          <ul className="hero-in mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/85" style={d(450)}>{trust.map(({ i: I, t }) => <li key={t} className="flex items-center gap-2"><I size={18} className="text-gold" />{t}</li>)}</ul>
        </div>
      </div>
      {/* Controles: setas, bolinhas e pausa */}
      <div className="absolute inset-x-0 bottom-5 z-10 mx-auto flex max-w-6xl items-center justify-between px-5">
        <div className="flex items-center gap-2" aria-label="Escolher banner">
          {slides.map((s, i) => (
            <button key={s.src} aria-label={`Banner ${i + 1} de ${slides.length}: ${s.headline}`} onClick={() => go(i)} className={`h-2.5 rounded-full transition-all duration-300 ${i === active ? 'w-8 bg-gold' : 'w-2.5 bg-white/50 hover:bg-white/80'}`} />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setPaused(p => !p)} aria-label={paused ? 'Retomar troca automática dos banners' : 'Pausar troca automática dos banners'} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition hover:border-gold hover:text-gold">{paused ? <Play size={18} /> : <Pause size={18} />}</button>
          <button onClick={() => go(active - 1)} aria-label="Banner anterior" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition hover:border-gold hover:text-gold"><ChevronLeft size={20} /></button>
          <button onClick={() => go(active + 1)} aria-label="Próximo banner" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition hover:border-gold hover:text-gold"><ChevronRight size={20} /></button>
        </div>
      </div>
      <span className="sr-only" aria-live="polite">Banner {active + 1} de {slides.length}: {slide.headline}</span>
    </section>
  )
}
