import { useEffect, useRef, useState } from 'react'
import { Menu, X, ChevronDown } from 'lucide-react'
import logo from '../../assets/logo.webp'
import { nav } from '../../config/brand'
import { routes } from '../../config/routes'
import { procedures } from '../../data/procedures'
import Button from '../ui/Button'
export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuBtnRef = useRef<HTMLButtonElement>(null)
  useEffect(() => { const f = () => setScrolled(scrollY > 40); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  // PR #48 (B8): o menu hambúrguer só fechava por clique. Agora o Escape
  // fecha o menu e devolve o foco ao botão, para quem navega por teclado.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); menuBtnRef.current?.focus() } }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open])
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/20 bg-navy/95 backdrop-blur max-lg:backdrop-blur-none">
      <div className={`mx-auto flex ${scrolled ? 'h-16' : 'h-20'} transition-[height] duration-300 max-w-6xl items-center justify-between gap-3 px-5`}>
        <a href="/" aria-label="PoltroConfort, início" className="shrink-0"><img src={logo} alt="PoltroConfort" width={300} height={213} className={`${scrolled ? 'h-11' : 'h-14'} w-auto transition-all duration-300`} /></a>
        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {nav.map(n => <a key={n.href} href={n.href} className="text-sm text-white transition hover:text-gold active:scale-95">{n.label}</a>)}
          <Button href={routes.simulator}>Simular Locação</Button>
        </nav>
        <div className="flex items-center gap-2 lg:hidden">
          {/* CTA sempre visível no celular, na faixa do header (PR #4).
              Antes o botão só aparecia dentro do menu hambúrguer. Compacto
              para caber com logo + menu em telas pequenas. */}
          <a href={routes.simulator} aria-label="Simular locação" className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-gold px-4 py-2 text-xs font-semibold text-navy transition hover:bg-[#e4c46c] active:scale-95">Simular Locação</a>
          <button ref={menuBtnRef} className="shrink-0 p-1 text-white" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="menu-mobile" aria-haspopup="true" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && <nav id="menu-mobile" aria-label="Principal" className="flex flex-col gap-1 border-t border-gold/20 bg-navy px-5 pb-6 pt-3 lg:hidden">
        {nav.map(n => <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-3 text-white transition active:scale-[0.98]">{n.label}</a>)}
        {/* Submenu "Para quem é" (PR #14): as 4 páginas de procedimentos ficam
            agrupadas aqui, e não soltas no menu, para não carregar o hambúrguer. */}
        <details className="group py-3 text-white">
          <summary className="flex cursor-pointer list-none items-center justify-between">Para quem é<ChevronDown size={18} className="transition-transform group-open:rotate-180" /></summary>
          <div className="mt-2 flex flex-col gap-1 border-l border-gold/30 pl-4">
            <a href="/#para-quem-e" onClick={() => setOpen(false)} className="py-2 text-sm text-white/80 transition active:scale-[0.98]">Ver todos</a>
            {procedures.map(p => <a key={p.slug} href={routes.procedure(p.slug)} onClick={() => setOpen(false)} className="py-2 text-sm text-white/80 transition active:scale-[0.98]">{p.menuLabel}</a>)}
          </div>
        </details>
      </nav>}
    </header>
  )
}
