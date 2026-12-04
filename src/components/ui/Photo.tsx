// Fotografia ou placeholder identificado. Sem src, mostra o espaço reservado para a foto real.
export default function Photo({ src, alt, label, className = '' }: { src?: string; alt: string; label: string; className?: string }) {
  if (src) return <img src={src} alt={alt} loading="lazy" className={className} />
  return <div role="img" aria-label={alt} className={`grid place-items-center bg-gradient-to-br from-ink to-navy p-6 text-center text-sm text-white/90 ${className}`}>Foto a substituir: {label}</div>
}
