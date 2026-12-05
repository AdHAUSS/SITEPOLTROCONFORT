import { useEffect, useState } from 'react'
// Rotas por hash: #/poltronas/<slug>, #/poltronas/<slug>/reserva e #/simular.
// Âncoras da própria página (#inicio, #poltronas, #como-funciona,
// #diferenciais, #duvidas, #contato, #reserva) mantêm a rota (null).
const parse = (h: string, prev: string | null) => { const m = h.match(/^#\/(poltronas\/[\w-]+(?:\/reserva)?|simular)$/); return m ? m[1] : ['#contato', '#reserva'].includes(h) ? prev : null }
// Âncoras — UMA única fonte de deslocamento (4 dez 2026, PR #4).
// O erro anterior era deslocamento somado: scroll-padding-top no html (4.5rem)
// + scroll-margin-top na seção (4.5rem) + padding da seção (py-12). O título
// ficava ~190 px abaixo do header e o fim da seção anterior aparecia no topo.
// Agora CSS não soma nada (scroll-padding-top: 0, sem scroll-margin) e o
// deslocamento é calculado aqui, a partir da altura real do header fixo
// (64 px rolado, 80 px no topo) + 12 px de respiro. #inicio vai para o topo (0),
// porque o hero já tem pt-32/pt-40 para compensar o header.
export function scrollToAnchor(id: string, behavior: ScrollBehavior = 'smooth') {
  if (id === 'inicio' || id === '') { scrollTo({ top: 0, behavior }); return }
  const el = document.getElementById(id)
  if (!el) return
  const headerH = document.querySelector('header')?.getBoundingClientRect().height ?? 72
  const top = el.getBoundingClientRect().top + window.scrollY - headerH - 12
  scrollTo({ top: Math.max(0, top), behavior })
}
export function useRoute() {
  const [route, setRoute] = useState<string | null>(() => parse(location.hash, null))
  useEffect(() => {
    const onHash = () => {
      setRoute(p => parse(location.hash, p))
      const h = location.hash
      if (h.startsWith('#/') || h === '' || h === '#') return
      scrollToAnchor(h.slice(1), 'smooth')
    }
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])
  // Intercepta cliques em âncoras da página: sem isso o navegador faz o
  // salto nativo (que somava os deslocamentos) e o useEffect acima nem
  // dispara quando a rota continua null — era o caso de #duvidas, #poltronas etc.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!a) return
      const href = a.getAttribute('href') || ''
      if (href.startsWith('#/') || href === '#') return
      e.preventDefault()
      history.pushState(null, '', href)
      scrollToAnchor(href.slice(1), 'smooth')
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
  // Carregamento direto com âncora na URL (ex. site.com/#duvidas).
  useEffect(() => {
    const h = location.hash
    if (h && !h.startsWith('#/')) {
      const t = setTimeout(() => scrollToAnchor(h.slice(1), 'instant'), 60)
      return () => clearTimeout(t)
    }
  }, [])
  useEffect(() => {
    const instant = { behavior: 'instant' as ScrollBehavior }
    if (route) {
      if (route.endsWith('/reserva')) scrollToAnchor('reserva', 'instant')
      else if (!['#contato', '#reserva'].includes(location.hash)) scrollTo({ top: 0, ...instant })
    }
  }, [route])
  const parts = route?.split('/') ?? []
  return { key: route ?? 'home', page: route === 'simular' ? 'simulator' : parts[0] === 'poltronas' ? 'model' : 'home', slug: parts[1] ?? null }
}
