import { useEffect, useState } from 'react'
// Rotas reais (PR #14, 6 dez 2026 — sem react-router): /, /simular,
// /poltronas/<slug>, /poltronas/<slug>/reserva e /para-quem/<slug>.
// History API + interceptação de cliques internos. O GitHub Pages serve o
// site em /SITEPOLTROCONFORT/ e o domínio final na raiz — por isso o prefixo
// da base é removido do pathname antes de interpretar a rota.
// Âncoras de seção da home (/​#poltronas, /​#duvidas etc.) e âncoras da
// própria página (#reserva) continuam funcionando, com o mesmo deslocamento
// único do PR #4 (altura real do header + 12 px; CSS não soma nada).
const BASE_PREFIX = '/SITEPOLTROCONFORT'
function stripBase(pathname: string) {
  if (pathname === BASE_PREFIX) return '/'
  if (pathname.startsWith(BASE_PREFIX + '/')) return pathname.slice(BASE_PREFIX.length)
  return pathname
}
function clean(path: string) { const p = path.replace(/\/+$/, ''); return p === '' ? '/' : p }
function current() { return { path: clean(stripBase(location.pathname)), hash: location.hash } }
// O pushState precisa manter o prefixo da base no GitHub Pages
// (/SITEPOLTROCONFORT/...): pushState com '/' puro levaria ao domínio raiz.
function withBase(path: string) {
  const base = location.pathname.startsWith(BASE_PREFIX) ? BASE_PREFIX : ''
  return base + path
}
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
  if (!el) return false
  const headerH = document.querySelector('header')?.getBoundingClientRect().height ?? 72
  const top = el.getBoundingClientRect().top + window.scrollY - headerH - 12
  scrollTo({ top: Math.max(0, top), behavior })
  return true
}
function applyScroll(path: string, hash: string, behavior: ScrollBehavior = 'instant') {
  if (hash && hash !== '#') {
    // A seção pode não existir ainda na primeira renderização da rota.
    // PR #19: o comportamento vem de quem chamou — 'smooth' no clique do
    // menu (o menu usa hrefs /#secao, que caem aqui), 'instant' no
    // carregamento direto e no voltar/avançar. Antes era sempre 'instant',
    // por isso o clique no menu pulava direto para a seção, sem animação.
    setTimeout(() => { if (!scrollToAnchor(hash.slice(1), behavior)) scrollTo({ top: 0, behavior }) }, 80)
    return
  }
  if (path.endsWith('/reserva')) { setTimeout(() => scrollToAnchor('reserva', behavior), 80); return }
  scrollTo({ top: 0, behavior })
}
export function useRoute() {
  const [loc, setLoc] = useState(current)
  // Voltar/avançar do navegador.
  useEffect(() => {
    const onPop = () => { const c = current(); setLoc(c); applyScroll(c.path, c.hash) }
    addEventListener('popstate', onPop)
    return () => removeEventListener('popstate', onPop)
  }, [])
  // Intercepta cliques em links internos e âncoras: sem isso o navegador
  // recarrega a página a cada rota (e o salto nativo das âncoras somava
  // deslocamentos, como no PR #4). Links externos (http, tel, WhatsApp)
  // e com target="_blank" passam direto.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href]') as HTMLAnchorElement | null
      if (!a || a.target === '_blank') return
      const href = a.getAttribute('href') || ''
      if (/^(https?:|mailto:|tel:|#)/.test(href) && !href.startsWith('#')) return
      if (href.startsWith('#')) {
        // Âncora da própria página (#reserva) ou de seção da home (#poltronas):
        // se a seção não está nesta página, vai para a home com a âncora.
        e.preventDefault()
        const id = href.slice(1)
        if (id === 'inicio' || id === '') { history.pushState(null, '', withBase('/')); setLoc(current()); scrollTo({ top: 0, behavior: 'smooth' }); return }
        if (document.getElementById(id)) { history.pushState(null, '', withBase(`/${href}`)); scrollToAnchor(id, 'smooth'); return }
        history.pushState(null, '', withBase(`/${href}`))
        setLoc(current())
        setTimeout(() => scrollToAnchor(id, 'smooth'), 100)
        return
      }
      if (!href.startsWith('/')) return
      e.preventDefault()
      history.pushState(null, '', withBase(href))
      const c = current()
      setLoc(c)
      // Clique no menu (/#secao) ou no logo (/): rola com animação suave.
      // Carregamento direto e voltar/avançar continuam instantâneos.
      applyScroll(c.path, c.hash, 'smooth')
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
  // Carregamento direto com âncora na URL (ex. site.com/#duvidas) ou com
  // rota de reserva (ex. site.com/poltronas/compacto/reserva).
  useEffect(() => {
    const c = current()
    if (c.hash || c.path.endsWith('/reserva')) applyScroll(c.path, c.hash)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const parts = loc.path.split('/').filter(Boolean)
  const page = loc.path === '/simular' ? 'simulator'
    : parts[0] === 'poltronas' ? 'model'
    : parts[0] === 'para-quem' ? 'procedure'
    : parts[0] === 'privacidade' || parts[0] === 'termos' || parts[0] === 'cancelamento' ? 'legal' : 'home'
  // PR #22 — o slug das páginas legais é o primeiro segmento (/privacidade,
  // /termos, /cancelamento), não o segundo. Antes o slug era sempre
  // parts[1], que é null nessas rotas, e o App só renderiza a LegalPage
  // quando há slug — então o clique no rodapé caía na home e voltava
  // para o topo do site. Nas páginas de modelo/procedimento o slug
  // continua sendo o segundo segmento (/poltronas/<slug>).
  const slug = page === 'legal' ? parts[0] ?? null : parts[1] ?? null
  return { key: loc.path + loc.hash, page, slug, reserve: loc.path.endsWith('/reserva') }
}
