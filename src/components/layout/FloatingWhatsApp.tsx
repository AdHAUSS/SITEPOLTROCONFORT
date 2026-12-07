import { MessageCircle } from 'lucide-react'
import { ctaHref } from '../../lib/whatsapp'
// Botão flutuante de WhatsApp em todas as telas: falar com alguém sem
// precisar completar o simulador. Usa o número configurado em brand.ts.
export default function FloatingWhatsApp() {
  return (
    <a
      href={ctaHref('Olá, vim pelo site! Quero falar com um especialista.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      title="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_24px_rgba(0,0,0,.3)] transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] active:scale-95"
    >
      <MessageCircle size={28} aria-hidden />
      <span className="sr-only">Falar no WhatsApp</span>
    </a>
  )
}
