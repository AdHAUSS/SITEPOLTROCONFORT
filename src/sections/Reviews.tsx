import { useEffect, useRef, useState } from 'react'
import Section, { H2 } from '../components/ui/Section'
import { reviews } from '../data/faq'
// Números com contagem crescente (PR #19): só os números animam, de 0 até
// o valor final, quando a seção entra na tela. Com
// prefers-reduced-motion, mostra o valor final direto, sem animação.
function useCountUp(target: number, started: boolean) {
  // Na pré-renderização (Node, sem window) o valor inicial é o final:
  // sem isso a home pré-renderizada diria "+ de 0 clientes ... em 0
  // cidades". No navegador nada muda: começa em 0 e anima ao entrar na tela.
  const [value, setValue] = useState(() => (typeof window === 'undefined' ? target : 0))
  useEffect(() => {
    if (!started) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setValue(target); return }
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 800)
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [started, target])
  return value
}
export default function Reviews() {
  const statsRef = useRef<HTMLParagraphElement>(null)
  const [started, setStarted] = useState(false)
  useEffect(() => {
    const el = statsRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); io.disconnect() } }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const clients = useCountUp(500, started)
  const cities = useCountUp(39, started)
  const list = reviews.length ? reviews : [1, 2, 3].map(n => ({ name: `Nome do cliente ${n}`, text: 'Espaço reservado para avaliação real. Nenhum depoimento foi inventado.', date: '' }))
  return (
    <Section>
      <H2>O Que Dizem Nossos Clientes</H2>
      <p ref={statsRef} data-reveal className="mx-auto mt-6 max-w-3xl text-center text-lg text-navy/80">
        + de <strong className="font-display text-2xl text-navy">{clients}</strong> clientes atendidos em <strong className="font-display text-2xl text-navy">{cities}</strong> cidades da Grande São Paulo.
      </p>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {list.map(r => <blockquote key={r.name + r.date} data-reveal className={`rounded-3xl bg-white/60 p-7 shadow-[0_10px_30px_rgba(6,28,54,.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(6,28,54,.14)] ${reviews.length ? 'border border-navy/10' : 'border border-dashed border-sky'}`}><p className="text-navy/80">{r.text}</p><footer className="mt-4 text-sm font-semibold">{r.name}{r.date ? <span className="mt-1 block text-xs font-normal text-navy/60">{r.date}</span> : null}</footer></blockquote>)}
      </div>
    </Section>
  )
}
