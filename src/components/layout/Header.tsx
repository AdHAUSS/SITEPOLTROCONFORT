import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../../assets/logo.png'
import { nav } from '../../config/brand'
import { routes } from '../../config/routes'
import Button from '../ui/Button'
export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => { const f = () => setScrolled(scrollY > 40); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/20 bg-navy/95 backdrop-blur">
      <div className={`mx-auto flex ${scrolled ? 'h-16' : 'h-20'} transition-[height] duration-300 max-w-6xl items-center justify-between px-5`}>
        {/* Logo: PNG atual mantido (177 KB). A conversão para WebP (~15 KB) precisa
            de upload binário e NÃO foi feita neste PR — ver descrição do PR. */}
        <a href="#inicio" aria-label="Poltroconfort, início"><img src={logo} alt="Poltroconfort" width={589} height={419} className={`${scrolled ? 'h-11' : 'h-14'} w-auto transition-all duration-300`} /></a>
        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {nav.map(n => <a key={n.href} href={n.href} className="text-sm text-white transition-colors hover:text-gold">{n.label}</a>)}
          <Button href={routes.simulator}>Simular Locação</Button>
        </nav>
        <button className="text-white lg:hidden" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav aria-label="Principal" className="flex flex-col gap-1 border-t border-gold/20 bg-navy px-5 pb-6 pt-3 lg:hidden">
        {nav.map(n => <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-3 text-white">{n.label}</a>)}
        <Button href={routes.simulator}>Simular Locação</Button>
      </nav>}
    </header>
  )
}
