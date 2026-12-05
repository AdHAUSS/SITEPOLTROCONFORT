import { useEffect, useState } from 'react'
import { Truck, Sparkles, ClipboardCheck, ChevronLeft, ChevronRight } from 'lucide-react'
import { images } from '../config/images'
import Button from '../components/ui/Button'
import { routes } from '../config/routes'
const trust = [{ i: Truck, t: 'Entrega e instalação' }, { i: Sparkles, t: 'Poltronas higienizadas' }, { i: ClipboardCheck, t: 'Orientação de utilização' }]
const d = (ms: number) => ({ animationDelay: `${ms}ms` })
const INTERVAL_MS = 6000
export default function Hero() {
  const slides = images.heroSlides
  const [active, setActive] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)
  useEffect(() => { setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches) }, [])
  // Troca automática suave (fade) a cada 6 s, sem botão de pausa: os banners
  // passam sozinhos. Só não troca automaticamente para quem prefere
  // movimento reduzido (prefers-reduced-motion).
  useEffect(() => {
    if (reducedMotion || slides.length < 2) return
    const t = setInterval(() => setActive(a => (a + 1) % slides.length), INTERVAL_MS)
    return () => clearInterval(t)
  }, [reducedMotion, slides.length])
  const go = (i: number) => setActive(((i % slides.length) + slides.length) % slides.length)
  const slide = slides[active]
  return (
    <section id="inicio" aria-roledescription="carrossel" aria-label="Banners da PoltroConfort" className="relative flex flex-col overflow-hidden rounded-b-[2.5rem] bg-navy text-white md:block md:h-[760px] md:rounded-b-[4rem]">
      {/* Texto primeiro (sempre visível, sobre o fundo azul-marinho). */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center px-5 pb-12 pt-32 md:h-full md:pb-24 md:pt-24">
        {/* key={active} reinicia a animação de entrada a cada banner */}
        <div key={active}>
          <h1 className="hero-in max-w-xl font-display text-4xl leading-[1.1] md:text-6xl">{slide.headline}</h1>
          <p className="hero-in mt-6 max-w-xl text-lg text-white/85" style={d(150)}>{slide.sub}</p>
          <div className="hero-in mt-9 flex flex-wrap gap-4" style={d(300)}><Button href={routes.simulator}>Simular Minha Locação</Button><Button href="#poltronas" variant="light">Conhecer as Poltronas</Button></div>
          <ul className="hero-in mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/85" style={d(450)}>{trust.map(({ i: I, t }) => <li key={t} className="flex items-center gap-2"><I size={18} className="text-gold" />{t}</li>)}</ul>
        </div>
      </div>
      {/* PR #13 — foto sem corte no celular, sem redimensionar a imagem:
          antes a foto era fundo em tela cheia (object-cover) de um banner
          de 620 px de altura: numa tela de 390 px de largura, uma foto
          1920x820 perdia ~70% da largura e a pessoa sumia do enquadramento
          (no banner 1, só apareciam o sofá e o aparador). Agora, no celular,
          a foto vira uma faixa abaixo do texto, com a mesma proporção da
          imagem (1920/820): a foto inteira aparece, sem corte nenhum.
          No desktop (md+) nada muda: foto em tela cheia por trás do texto,
          com o gradiente azul da marca. O arquivo da imagem não foi
          alterado — só CSS. Os slides inativos ficam escondidos no celular
          (hidden) e absolutos no desktop, como antes. */}
      {slides.map((s, i) => (
        <div key={s.src} aria-hidden={i !== active} className={`aspect-[1920/820] transition-opacity duration-1000 md:absolute md:inset-x-0 md:bottom-0 md:top-20 md:aspect-auto ${i === active ? 'relative opacity-100' : 'hidden opacity-0 md:block'}`}>
          <img src={s.src} alt="" fetchPriority={i === 0 ? 'high' : undefined} loading={i === 0 ? 'eager' : 'lazy'} style={{ objectPosition: s.pos }} className={`h-full w-full object-cover ${s.flip ? '-scale-x-100' : ''}`} />
          {/* Gradiente azul da marca no desktop: forte à esquerda (texto), transparente à direita (foto) */}
          <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-[#061c36] via-[#061c36]/85 to-[#061c36]/15 md:block md:via-[#061c36]/70 md:to-[#061c36]/5" />
          {/* Sombra suave só na base da faixa no celular, para as bolinhas e as setas lerem bem sobre a foto clara */}
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#061c36]/50 to-transparent md:hidden" />
        </div>
      ))}
      {/* Controles: bolinhas e setas (sem botão de pausa — a troca é automática) */}
      <div className="absolute inset-x-0 bottom-5 z-10 mx-auto flex max-w-6xl items-center justify-between px-5">
        <div className="flex items-center gap-2" aria-label="Escolher banner">
          {slides.map((s, i) => (
            <button key={s.src} aria-label={`Banner ${i + 1} de ${slides.length}: ${s.headline}`} onClick={() => go(i)} className={`h-2.5 rounded-full transition-all duration-300 ${i === active ? 'w-8 bg-gold' : 'w-2.5 bg-white/50 hover:bg-white/80'}`} />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => go(active - 1)} aria-label="Banner anterior" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition hover:border-gold hover:text-gold"><ChevronLeft size={20} /></button>
          <button onClick={() => go(active + 1)} aria-label="Próximo banner" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition hover:border-gold hover:text-gold"><ChevronRight size={20} /></button>
        </div>
      </div>
      <span className="sr-only" aria-live="polite">Banner {active + 1} de {slides.length}: {slide.headline}</span>
    </section>
  )
}
