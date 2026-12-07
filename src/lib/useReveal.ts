import { useEffect } from 'react'
// Revela elementos com data-reveal TODA VEZ que entram na tela.
// O valor do atributo é o atraso em ms (escalonamento).
// Ao sair da tela, a classe is-in é removida: o elemento volta ao estado
// inicial e anima de novo quando o cliente rolar de volta. Antes era
// "uma vez só" (unobserve após revelar) e o site ficava estático ao voltar.
// Sem IntersectionObserver ou com prefers-reduced-motion, a classe
// reveal-ready nem é aplicada — ou seja, o conteúdo já nasce visível.
// PR #50: o efeito rodava só na troca de rota. Nas páginas lazy (PR #48),
// na troca de rota ainda está o "Carregando…" do Suspense — os elementos
// da página só montam depois, quando o arquivo chega, e ninguém mais os
// observava: nasciam invisíveis (opacity: 0) e ficavam assim para sempre,
// só aparecendo na segunda visita (arquivo já em memória). Agora um
// MutationObserver acompanha o que monta depois e observa os novos
// [data-reveal] — a página revela mesmo chegando atrasada.
export function useReveal(key?: unknown) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    // No celular (ponteiro de toque), revelar uma vez só: repetir a
    // animação a cada rolagem custa quadros no celular (PR #46). No
    // computador, continua repetindo ao voltar para a seção (PR #36).
    const once = matchMedia('(pointer: coarse)').matches
    document.documentElement.classList.add('reveal-ready')
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.intersectionRatio >= 0.12) {
        e.target.classList.add('is-in')
        if (once) io.unobserve(e.target)
      } else if (!once) {
        e.target.classList.remove('is-in')
      }
    }), { threshold: [0, 0.12], rootMargin: '0px 0px -40px 0px' })
    const watch = (el: HTMLElement) => { el.style.setProperty('--d', `${el.dataset.reveal || 0}ms`); io.observe(el) }
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(watch)
    // Páginas lazy montam depois do efeito: observa o que for entrando.
    const mo = new MutationObserver(muts => {
      for (const m of muts) for (const n of m.addedNodes) {
        if (!(n instanceof HTMLElement)) continue
        if (n.hasAttribute('data-reveal')) watch(n)
        n.querySelectorAll<HTMLElement>('[data-reveal]').forEach(watch)
      }
    })
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
  }, [key])
}
