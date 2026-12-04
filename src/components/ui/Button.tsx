import type { ReactNode } from 'react'
const styles = {
  gold: 'bg-gold text-navy hover:bg-[#e4c46c]',
  light: 'border border-white/40 text-white hover:border-gold hover:text-gold',
  dark: 'border border-navy/30 text-navy hover:border-navy hover:bg-navy hover:text-white',
}
export default function Button({ href, variant = 'gold', children }: { href: string; variant?: keyof typeof styles; children: ReactNode }) {
  return <a href={href} className={`inline-flex items-center justify-center px-6 py-3 text-sm font-semibold tracking-wide transition-colors rounded-sm ${styles[variant]}`}>{children}</a>
}
