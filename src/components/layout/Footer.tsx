import { MessageCircle, AtSign } from 'lucide-react'
import logo from '../../assets/logo.png'
import { brand, nav } from '../../config/brand'
import { ctaHref } from '../../lib/whatsapp'
const tbd = (v: string) => v || 'A definir'
export default function Footer() {
  return (
    <footer id="contato" className="grain-light rounded-t-[2.5rem] border-t border-gold/20 bg-navy py-16 md:rounded-t-[4rem] text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-3">
        <div><img src={logo} alt="Poltroconfort" width={589} height={419} className="h-16 w-auto" /><p className="mt-4 max-w-xs text-sm">{brand.about}</p></div>
        <nav aria-label="Rodapé" className="flex flex-col gap-2 text-sm">{nav.map(n => <a key={n.href} href={n.href} className="hover:text-gold">{n.label}</a>)}</nav>
        <ul className="space-y-3 text-sm">
          <li className="flex items-center gap-2"><MessageCircle size={18} className="text-gold" /><a href={ctaHref()} className="hover:text-gold">WhatsApp: {tbd(brand.whatsappNumber)}</a></li>
          <li className="flex items-center gap-2"><AtSign size={18} className="text-gold" /><a href={brand.instagramUrl || '#contato'} className="hover:text-gold">Instagram: {tbd(brand.instagramUrl)}</a></li>
          <li>Área de atendimento: {brand.area}</li>
          <li><a href={brand.privacyUrl || '#contato'} className="hover:text-gold">Política de privacidade</a></li>
        </ul>
      </div>
      <p className="mx-auto mt-12 max-w-6xl border-t border-white/10 px-5 pt-6 text-sm text-white/70">© {new Date().getFullYear()} {brand.name}. Todos os direitos reservados. CNPJ: a definir.</p>
    </footer>
  )
}
