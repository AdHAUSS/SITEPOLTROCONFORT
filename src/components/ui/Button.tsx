import type { ReactNode } from 'react'
const styles = {
  gold: 'bg-gold text-navy hover:bg-[#e4c46c] hover:shadow-[0_10px_24px_rgba(217,179,80,.35)]',
  light: 'border border-white/40 text-white hover:border-gold hover:text-gold',
  dark: 'border border-navy/30 text-navy hover:border-navy hover:bg-navy hover:text-white',
}
export default function Button({ href, variant = 'gold', className = '', children }: { href: string; variant?: keyof typeof styles; className?: string; children: ReactNode }) {
  return (
    <a href={href} className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-3 text-sm font-semibold tracking-wide transition duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 ${styles[variant]} ${className}`}>
      <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100" />
      <span className="relative">{children}</span>
    </a>
  )
}
