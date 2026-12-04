import type { ReactNode } from 'react'
const tones = { light: 'bg-white text-navy', sand: 'bg-sand text-navy', navy: 'bg-navy text-white' }
export default function Section({ id, tone = 'light', children }: { id?: string; tone?: keyof typeof tones; children: ReactNode }) {
  return <section id={id} className={`${tones[tone]} py-20 md:py-28`}><div className="mx-auto max-w-6xl px-5">{children}</div></section>
}
export const H2 = ({ children, dark }: { children: ReactNode; dark?: boolean }) => <h2 className={`font-display text-3xl leading-tight md:text-5xl ${dark ? 'text-white' : ''}`}>{children}</h2>
