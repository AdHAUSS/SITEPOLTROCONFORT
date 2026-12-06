// Google Tag Manager (PR #21): o GTM só é carregado depois que o visitante
// aceita os cookies no banner (CookieBanner). Antes disso, nenhum script de
// rastreamento é carregado — o index.html não inclui mais o gtm.js.
// Sem consentimento, o site funciona normalmente, só sem medição.
const GTM_ID = 'GTM-P32B7KCF'
let loaded = false
declare global { interface Window { dataLayer?: unknown[] } }
export function loadGtm() {
  if (loaded || typeof document === 'undefined') return
  loaded = true
  const w = window as unknown as { dataLayer: unknown[] }
  w.dataLayer = w.dataLayer || []
  w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
  document.head.appendChild(s)
}
