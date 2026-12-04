import type { ReactNode } from 'react'
const tones = { light: 'bg-white text-navy', sand: 'bg-sand text-navy', navy: 'bg-navy text-white' }
export default function Section({ id, tone = 'light', children }: { id?: string; tone?: keyof typeof tones; children: ReactNode }) {
  return <section id={id} className={`${tones[tone]} relative -mt-10 rounded-t-[2.5rem] pb-20 pt-24 md:-mt-14 md:rounded-t-[4rem] md:pb-28 md:pt-32`}><div className="mx-auto max-w-6xl px-5">{children}</div></section>
}
export const H2 = ({ children, dark }: { children: ReactNode; dark?: boolean }) => <h2 data-reveal className={`font-display text-3xl leading-tight md:text-5xl ${dark ? 'text-white' : ''}`}>{children}</h2>
