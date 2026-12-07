// Fotografia ou placeholder identificado. Sem src, mostra o espaço reservado para a foto real.
// decoding="async" (PR #52): o navegador decodifica a foto fora do caminho
// crítico — sem ele, a decodificação das 4 fotos do catálogo acontecia
// junto com a rolagem e travava o celular ao chegar nos modelos.
export default function Photo({ src, alt, label, className = '' }: { src?: string; alt: string; label: string; className?: string }) {
  if (src) return <img src={src} alt={alt} loading="lazy" decoding="async" className={className} />
  return <div role="img" aria-label={alt} className={`grid place-items-center bg-gradient-to-br from-ink to-navy p-6 text-center text-sm text-white/90 ${className}`}>Foto a substituir: {label}</div>
}
