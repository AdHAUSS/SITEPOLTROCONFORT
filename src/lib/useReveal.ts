import { useEffect } from 'react'
// Revela elementos com data-reveal ao entrar na tela. O valor do atributo é o atraso em ms (escalonamento).
export function useReveal(key?: unknown) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    document.documentElement.classList.add('reveal-ready')
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.intersectionRatio >= 0.12) e.target.classList.add('is-in'); else if (!e.isIntersecting) e.target.classList.remove('is-in') }), { threshold: [0, 0.12], rootMargin: '0px 0px -40px 0px' })
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el => { el.style.setProperty('--d', `${el.dataset.reveal || 0}ms`); io.observe(el) })
    return () => io.disconnect()
  }, [key])
}
// Parallax leve: desloca a moldura do banner conforme a rolagem (var --py).
export function useParallax() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let r = 0
    const f = () => { cancelAnimationFrame(r); r = requestAnimationFrame(() => document.documentElement.style.setProperty('--py', String(Math.min(scrollY, 700) * 0.06))) }
    addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f)
  }, [])
}
