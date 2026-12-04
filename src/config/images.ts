// Todos os espaços de imagem do site. Troque o arquivo em public/images (ver LEIA-ME.txt) ou o caminho aqui.
// fit: 'cover' = fotografia preenchendo o quadro | 'contain' = recorte de produto com margem.
export type Fit = 'cover' | 'contain'
const u = (f: string) => `${import.meta.env.BASE_URL}images/${f}`
const slots = (slug: string) => [slug, `${slug}-2`, `${slug}-3`, `${slug}-4`].map(n => u(`${n}.webp`))
export const images = {
  hero: { src: u('hero.webp'), alt: 'Paciente se levantando com apoio do sistema LIFT de uma poltrona', fit: 'contain' as Fit },
  about: { src: u('sobre.webp'), alt: 'Paciente reclinada em poltrona com apoio para as pernas', fit: 'contain' as Fit },
  spotlight: { src: u('ambiente.webp'), alt: 'Ambiente residencial com poltrona Poltroconfort', fit: 'cover' as Fit },
  // Galeria de cada modelo (4 fotos). A 1ª também aparece no card do catálogo. Novo modelo: adicione uma linha aqui.
  products: { 'modelo-a': slots('modelo-a'), 'modelo-b': slots('modelo-b'), 'modelo-c': slots('modelo-c') } as Record<string, string[]>,
  productFit: 'contain' as Fit,
}
