import type { ReactNode } from 'react'
export default function Section({ id, children }: { id?: string; children: ReactNode }) {
  return <section id={id} className="scroll-mt-[4.5rem] py-12 md:py-16"><div className="mx-auto max-w-6xl px-5">{children}</div></section>
}
export const H2 = ({ children, dark }: { children: ReactNode; dark?: boolean }) => <h2 data-reveal className={`font-display text-3xl leading-tight md:text-5xl ${dark ? 'engraved-dark text-white' : 'engraved'}`}>{children}<span className="line mt-5 block h-0.5 w-14 bg-gold" /></h2>
