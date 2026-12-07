import type { ReactNode } from 'react'
// Rolagem no celular (PR #46): o navegador pula o trabalho de montar e
// pintar as seções fora da tela, e só monta quando entram na tela. O
// tamanho intrínseco evita pulo na barra de rolagem. Não vale para o
// banner (primeira tela), que tem componente próprio.
export default function Section({ id, children }: { id?: string; children: ReactNode }) {
  return <section id={id} className="py-12 [content-visibility:auto] [contain-intrinsic-size:auto_600px] md:py-16"><div className="mx-auto max-w-6xl px-5">{children}</div></section>
}
export const H2 = ({ children, dark }: { children: ReactNode; dark?: boolean }) => <h2 data-reveal className={`font-display text-3xl leading-tight md:text-5xl ${dark ? 'engraved-dark text-white' : 'engraved'}`}>{children}<span className="line mt-5 block h-0.5 w-14 bg-gold" /></h2>
