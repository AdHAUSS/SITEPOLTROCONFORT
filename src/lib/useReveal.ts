import { useEffect } from 'react'
// Revela elementos com data-reveal ao entrar na tela. O valor do atributo é o atraso em ms (escalonamento).
export function useReveal(key?: unknown) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    document.documentElement.classList.add('reveal-ready')
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) } }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el => { el.style.setProperty('--d', `${el.dataset.reveal || 0}ms`); io.observe(el) })
    return () => io.disconnect()
  }, [key])
}
