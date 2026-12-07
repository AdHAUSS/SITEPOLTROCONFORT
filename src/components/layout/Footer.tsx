import { MessageCircle } from 'lucide-react'
import logo from '../../assets/logo.webp'
import { brand, nav } from '../../config/brand'
import { ctaHref } from '../../lib/whatsapp'
// Ícone do Instagram em SVG inline: o lucide-react instalado não exporta
// mais o ícone de marca "Instagram" (removido nas versões recentes), e o
// build quebrava com TS2305. Este SVG segue o traço do lucide (stroke 1.5).
const InstagramIcon = ({ size = 28, className = '' }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)
export default function Footer() {
  return (
    <footer id="contato" className="grain-light rounded-t-[2.5rem] border-t border-gold/20 bg-navy py-12 pb-24 text-white/80 md:rounded-t-[4rem] md:py-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-3">
        <div><img src={logo} alt="PoltroConfort" width={300} height={213} className="h-16 w-auto" /><p className="mt-4 max-w-xs text-sm">{brand.about}</p></div>
        <nav aria-label="Rodapé" className="flex flex-col gap-2 text-sm"><span className="mb-1 text-xs font-semibold uppercase tracking-wider text-white/50">Navegação</span>{nav.map(n => <a key={n.href} href={n.href} className="w-fit hover:text-gold">{n.label}</a>)}</nav>
        <div className="flex flex-col gap-3">
          <span className="mb-1 text-xs font-semibold uppercase tracking-wider text-white/50">Contato</span>
          <a href={ctaHref()} aria-label="Falar conosco no WhatsApp" className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 px-5 py-4 transition hover:border-gold hover:bg-white/10 active:scale-[0.98]">
            <MessageCircle size={28} className="shrink-0 text-gold" />
            <span><strong className="block text-white">Fale conosco no WhatsApp</strong><span className="block text-sm text-white/70">Clique para abrir a conversa</span></span>
          </a>
          <a href={brand.instagramUrl || '#contato'} aria-label="Siga-nos no Instagram: arroba poltroconfort_ofc" className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 px-5 py-4 transition hover:border-gold hover:bg-white/10 active:scale-[0.98]">
            <InstagramIcon size={28} className="shrink-0 text-gold" />
            <span><strong className="block text-white">Siga-nos no Instagram</strong><span className="block text-sm text-white/70">@poltroconfort_ofc</span></span>
          </a>
        </div>
      </div>
      {/* Barra inferior (PR #57): no celular os links legais empilhavam
          com quebra irregular e ficavam grudados na linha da área e no
          copyright — agora são uma lista vertical com respiro, e o
          rodapé ganha mais espaço embaixo para o copyright não ficar
          atrás do botão flutuante do WhatsApp. No computador nada muda. */}
      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-4 border-t border-white/10 px-5 pt-6 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
        <span>Área de atendimento: {brand.area}</span>
        <nav aria-label="Informações legais" className="flex flex-col items-start gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-2">
          <a href={brand.privacyUrl || '#contato'} className="hover:text-gold">Política de privacidade</a>
          <a href={brand.termsUrl || '#contato'} className="hover:text-gold">Termos de uso</a>
          <a href={brand.cancellationUrl || '#contato'} className="hover:text-gold">Cancelamento e reembolso</a>
          <button type="button" onClick={() => dispatchEvent(new Event('poltroconfort:open-cookie-preferences'))} className="hover:text-gold">Preferências de cookies</button>
        </nav>
      </div>
      <p className="mx-auto mt-6 max-w-6xl px-5 text-sm text-white/70">© {new Date().getFullYear()} {brand.name}. Todos os direitos reservados.</p>
    </footer>
  )
}
