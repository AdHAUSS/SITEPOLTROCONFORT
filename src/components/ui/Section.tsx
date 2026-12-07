import type { ReactNode } from 'react'
// PR #53: sem content-visibility. Ele foi posto na PR #46 para o navegador
// pular as seções fora da tela, mas no celular cada seção que entrava na
// tela precisava ser montada e pintada de uma vez — um tranco a cada
// seção, durante a rolagem de toda a home. Nos modelos isso já tinha
// sido confirmado: tirar o content-visibility do catálogo (PR #52)
// melhorou a rolagem ali. Agora vale para todas as seções: a página
// inteira já nasce montada e a rolagem passa lisa. O custo é um pouco
// mais de trabalho na carga inicial — a página é pequena e o LCP (o
// banner) não depende disso.
export default function Section({ id, children }: { id?: string; children: ReactNode }) {
  return <section id={id} className="py-12 md:py-16"><div className="mx-auto max-w-6xl px-5">{children}</div></section>
}
export const H2 = ({ children, dark }: { children: ReactNode; dark?: boolean }) => <h2 data-reveal className={`font-display text-3xl leading-tight md:text-5xl ${dark ? 'engraved-dark text-white' : 'engraved'}`}>{children}<span className="line mt-5 block h-0.5 w-14 bg-gold" /></h2>
