// Todos os espaços de imagem do site. Troque o arquivo em public/images (ver LEIA-ME.txt) ou o caminho aqui.
// fit: 'cover' = fotografia preenchendo o quadro | 'contain' = recorte de produto com margem.
export type Fit = 'cover' | 'contain'
const u = (f: string) => `${import.meta.env.BASE_URL}images/${f}`
// ATENÇÃO (4 dez 2026): cada modelo tem UMA foto real por enquanto.
// A Sheila subiu as fotos com os nomes originais do WhatsApp em
// public/images/ (sem renomear, e as antigas modelo-a/b/c.webp ficaram lá).
// Os caminhos abaixo usam os nomes reais, com espaços codificados (%20).
// Para renomear depois, renomeie os arquivos no GitHub e ajuste aqui.
export const images = {
  hero: { src: u('hero.webp'), alt: 'Paciente se levantando com apoio do sistema LIFT de uma poltrona', fit: 'contain' as Fit },
  about: { src: u('sobre.webp'), alt: 'Paciente reclinada em poltrona com apoio para as pernas', fit: 'contain' as Fit },
  spotlight: { src: u('ambiente.webp'), alt: 'Ambiente residencial com poltrona Poltroconfort', fit: 'cover' as Fit },
  // Galeria de cada modelo (1 foto real cada, por enquanto). A foto também aparece no card do catálogo.
  products: {
    compacto: [u('WhatsApp%20Image%202026-12-04%20at%2016.53.44%20(1).jpeg')],
    medio: [u('WhatsApp%20Image%202026-12-04%20at%2016.53.42%20(1).jpeg')],
    grande: [u('WhatsApp%20Image%202026-12-04%20at%2016.53.42.jpeg')],
    'extra-grande': [u('WhatsApp%20Image%202026-12-04%20at%2016.53.43.jpeg')],
  } as Record<string, string[]>,
  productFit: 'cover' as Fit,
}
