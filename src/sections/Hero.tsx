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
  // PR #48 (A4): na primeira carga só o banner ativo existe no DOM. Antes,
  // os 3 banners eram renderizados sempre — e como o hero é a primeira
  // tela, o `loading="lazy"` dos outros 2 não adiava nada: ~175 KB a mais
  // no celular para baixar 2 fotos invisíveis. Agora o próximo banner é
  // pré-carregado 1 s depois da troca (fora do caminho do LCP) e entra em
  // cache antes da troca automática de 6 s. O banner ativo sempre rende
  // a imagem, então a navegação manual (bolinhas/setas) também funciona.
  // PR #49: o pré-carregamento baixava as DUAS versões do próximo banner
  // (desktop + mobile) — no celular, a versão de 1920 px (~272 KB nos 2
  // banners seguintes) baixava sem nunca ser exibida. Agora só baixa a
  // variante da largura de tela atual, igual ao <picture>.
  const [loaded, setLoaded] = useState<ReadonlySet<number>>(new Set([0]))
  useEffect(() => {
    const next = (active + 1) % slides.length
    if (loaded.has(next)) return
    const t = setTimeout(() => {
      const s = slides[next]
      const isDesktop = window.matchMedia('(min-width: 768px)').matches
      const img = new Image(); img.src = isDesktop ? s.src : s.mobileSrc
      setLoaded(prev => new Set(prev).add(next))
    }, 1000)
    return () => clearTimeout(t)
  }, [active, loaded, slides])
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
    <section id="inicio" aria-roledescription="carrossel" aria-label="Banners da PoltroConfort" className="relative overflow-hidden rounded-b-[2.5rem] bg-navy text-white md:h-[760px] md:rounded-b-[4rem]">
      {/* PR #14 — foto vertical no celular, texto por cima como no desktop:
          a faixa do PR #13 ficou desconfigurada (foto fininha, texto longe
          da foto, setas enormes). Agora cada banner tem duas versões da
          mesma cena: a larga 1920x820 no computador e a vertical 768x1376
          no celular, escolhida pelo <picture> por largura de tela.
          O texto volta a ficar por cima da foto, com o gradiente azul da
          marca. As fotos começam abaixo do header (top-20 = 80 px). */}
      {slides.map((s, i) => (
        <div key={s.src} aria-hidden={i !== active} className={`absolute inset-x-0 bottom-0 top-20 transition-opacity duration-1000 ${i === active ? 'opacity-100' : 'opacity-0'}`}>
          {(i === active || loaded.has(i)) && (
          <picture className="block h-full w-full">
            <source media="(min-width: 768px)" srcSet={s.src} />
            <img src={s.mobileSrc} alt="" fetchPriority={i === 0 ? 'high' : undefined} loading={i === 0 ? 'eager' : 'lazy'} style={{ objectPosition: s.pos }} className={`h-full w-full object-cover ${s.flip ? '-scale-x-100' : ''}`} />
          </picture>
          )}
          {/* PR #15 — gradiente vertical no celular: o gradiente lateral do
              desktop cobria a foto inteira no celular (o texto ocupa quase
              toda a largura) e a pessoa ficava escondida atrás do azul.
              No celular, escuro só no topo (atrás do título e do subtítulo),
              transparente no meio (pessoa e poltrona limpas) e sombra suave
              na base (itens de confiança e controles). No computador o
              gradiente lateral continua igual. */}
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(6,28,54,0.92),rgba(6,28,54,0.5)_38%,rgba(6,28,54,0)_62%,rgba(6,28,54,0.55))] md:hidden" />
          {/* Gradiente azul da marca no desktop: forte à esquerda (texto), transparente à direita (foto) */}
          <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-[#061c36] via-[#061c36]/70 to-[#061c36]/5 md:block" />
        </div>
      ))}
      {/* Altura fixa no desktop (760 px): antes a altura era empurrada pelo
          tamanho do texto de cada slide, então a área do banner mudava de
          um banner para o outro e a borda arredondada da base nem sempre
          aparecia. Agora os 3 banners têm a mesma área. */}
      <div className="relative z-10 mx-auto flex min-h-[620px] max-w-6xl items-center px-5 pb-28 pt-32 md:h-full md:min-h-0 md:pb-24 md:pt-24">
        {/* key={active} reinicia a animação de entrada a cada banner */}
        <div key={active}>
          <h1 className="hero-in max-w-xl font-display text-4xl leading-[1.1] md:text-6xl">{slide.headline}</h1>
          <p className="hero-in mt-6 max-w-xl text-lg text-white/85" style={d(150)}>{slide.sub}</p>
          <div className="hero-in mt-9 flex flex-wrap gap-4" style={d(300)}><Button href={routes.simulator}>Simular Minha Locação</Button><Button href="/#poltronas" variant="light" className="max-md:bg-navy/70">Conhecer as Poltronas</Button></div>
          <ul className="hero-in mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/85" style={d(450)}>{trust.map(({ i: I, t }) => <li key={t} className="flex items-center gap-2"><I size={18} className="text-gold" />{t}</li>)}</ul>
        </div>
      </div>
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
