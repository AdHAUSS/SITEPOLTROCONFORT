import { useEffect, useState } from 'react'
import { loadGtm } from '../../lib/analytics'
// Aviso de cookies (PR #21, LGPD): o Google Tag Manager só é carregado
// depois do aceite. A escolha fica salva em localStorage; o rodapé tem o
// link "Preferências de cookies", que reabre o aviso (evento
// 'poltroconfort:open-cookie-preferences').
const KEY = 'poltroconfort-cookie-consent'
export default function CookieBanner() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY)
      if (saved === 'accepted') { loadGtm(); return }
      if (saved === 'declined') return
    } catch { /* armazenamento indisponível: mostra o aviso */ }
    setVisible(true)
  }, [])
  useEffect(() => {
    const open = () => setVisible(true)
    addEventListener('poltroconfort:open-cookie-preferences', open)
    return () => removeEventListener('poltroconfort:open-cookie-preferences', open)
  }, [])
  const choose = (value: 'accepted' | 'declined') => {
    try { localStorage.setItem(KEY, value) } catch { /* segue sem salvar */ }
    if (value === 'accepted') loadGtm()
    // PR #48 (B1): recusar depois de ter aceitado não apagava nada — os
    // cookies de medição (_ga, _gid) da sessão anterior ficavam até
    // expirarem. Agora a recusa apaga os cookies de medição no navegador.
    if (value === 'declined') {
      try {
        for (const name of document.cookie.split(';').map(c => c.split('=')[0].trim())) {
          if (/^(_ga|_gid|_gat)/.test(name)) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
        }
      } catch { /* segue sem apagar */ }
    }
    setVisible(false)
  }
  if (!visible) return null
  return (
    <div role="region" aria-label="Aviso de cookies" className="fixed inset-x-0 bottom-0 z-50 border-t border-gold/30 bg-navy px-5 py-5 text-white shadow-[0_-8px_30px_rgba(6,28,54,.35)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="max-w-2xl text-sm leading-relaxed text-white/85">Usamos cookies para medir o acesso ao site e melhorar sua experiência. Você pode aceitar ou recusar os cookies não essenciais. Saiba mais na nossa <a href="/privacidade" className="underline hover:text-gold">Política de Privacidade</a>.</p>
        <div className="flex shrink-0 gap-3">
          <button type="button" onClick={() => choose('declined')} className="rounded-full border border-white/40 px-5 py-2.5 text-sm font-semibold transition hover:border-gold hover:text-gold">Recusar</button>
          <button type="button" onClick={() => choose('accepted')} className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy transition hover:bg-[#e4c46c]">Aceitar cookies</button>
        </div>
      </div>
    </div>
  )
}
