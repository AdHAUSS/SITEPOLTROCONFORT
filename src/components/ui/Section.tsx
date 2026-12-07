import type { ReactNode } from 'react'
// Rolagem no celular (PR #46): o navegador pula o trabalho de montar e
// pintar as seções fora da tela, e só monta quando entram na tela. O
// tamanho intrínseco evita pulo na barra de rolagem. Não vale para o
// banner (primeira tela), que tem componente próprio.
// PR #52: o catálogo não usa content-visibility — a seção tem ~2.900 px
// no celular (4 cartões empilhados) contra 600 px reservados, então ao
// entrar na tela o navegador montava e pintava tudo de uma vez e a altura
// da página saltava: é parte da travada ao chegar nos modelos. Sem ele,
// o catálogo já nasce montado e a rolagem passa lisa.
export default function Section({ id, children, contentVisibility = true }: { id?: string; children: ReactNode; contentVisibility?: boolean }) {
  return <section id={id} className={`py-12 md:py-16 ${contentVisibility ? '[content-visibility:auto] [contain-intrinsic-size:auto_600px]' : ''}`}><div className="mx-auto max-w-6xl px-5">{children}</div></section>
}
export const H2 = ({ children, dark }: { children: ReactNode; dark?: boolean }) => <h2 data-reveal className={`font-display text-3xl leading-tight md:text-5xl ${dark ? 'engraved-dark text-white' : 'engraved'}`}>{children}<span className="line mt-5 block h-0.5 w-14 bg-gold" /></h2>
