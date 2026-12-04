import { useEffect, useState } from 'react'
// #/poltronas/modelo-a, #/poltronas/modelo-a/reserva e #/simular. Âncoras da própria página (#contato, #reserva) mantêm a rota.
const parse = (h: string, prev: string | null) => { const m = h.match(/^#\/(poltronas\/[\w-]+(?:\/reserva)?|simular)$/); return m ? m[1] : ['#contato', '#reserva'].includes(h) ? prev : null }
export function useRoute() {
  const [route, setRoute] = useState<string | null>(() => parse(location.hash, null))
  useEffect(() => { const f = () => setRoute(p => parse(location.hash, p)); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  useEffect(() => {
    const instant = { behavior: 'instant' as ScrollBehavior }
    if (route) {
      if (route.endsWith('/reserva')) document.getElementById('reserva')?.scrollIntoView(instant)
      else if (!['#contato', '#reserva'].includes(location.hash)) scrollTo({ top: 0, ...instant })
    } else { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(instant); else scrollTo({ top: 0, ...instant }) }
  }, [route])
  const parts = route?.split('/') ?? []
  return { key: route ?? 'home', page: route === 'simular' ? 'simulator' : parts[0] === 'poltronas' ? 'model' : 'home', slug: parts[1] ?? null }
}
