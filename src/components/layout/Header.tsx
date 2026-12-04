import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../../assets/logo.png'
import { nav } from '../../config/brand'
import { ctaHref } from '../../lib/whatsapp'
import Button from '../ui/Button'
export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/20 bg-navy/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
        <a href="#inicio" aria-label="Poltroconfort, início"><img src={logo} alt="Poltroconfort" className="h-14 w-auto" /></a>
        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {nav.map(n => <a key={n.href} href={n.href} className="text-sm text-white/80 transition-colors hover:text-gold">{n.label}</a>)}
          <Button href={ctaHref()}>Simular Locação</Button>
        </nav>
        <button className="text-white lg:hidden" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav aria-label="Principal" className="flex flex-col gap-1 border-t border-gold/20 bg-navy px-5 pb-6 pt-3 lg:hidden">
        {nav.map(n => <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-3 text-white/90">{n.label}</a>)}
        <Button href={ctaHref()}>Simular Locação</Button>
      </nav>}
    </header>
  )
}
