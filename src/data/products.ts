import { images } from '../config/images'
export interface Product { slug: string; name: string; description: string; longDescription: string; features: string[]; specs: { label: string; value: string }[]; gallery: string[]; thumb: string; provisional: boolean }
const TBD = 'A definir'
// Modelos reais (nomes e descrições confirmados pela Sheila em 4 dez 2026,
// conforme o print do catálogo). Revestimento confirmado pela Sheila em
// 7 dez 2026: Compacto e Grande em Corano; Médio e Extra Grande em Suede.
// Dimensões e capacidade seguem "A definir" — não inventar até a Patrícia
// confirmar os dados de cada modelo.
const make = (slug: string, name: string, description: string, features: string[], covering: string): Product => ({
  slug,
  name,
  provisional: false,
  gallery: images.products[slug],
  // Miniatura do simulador (PR #48, M10): 160 px, usada só nos botões de
  // modelo do ReservePanel, que exibem a foto com 80x64 px.
  thumb: images.thumbs[slug],
  description,
  longDescription: description,
  features,
  specs: [{ label: 'Dimensões', value: TBD }, { label: 'Revestimento', value: covering }, { label: 'Capacidade de peso', value: TBD }, { label: 'Acionamento', value: TBD }],
})
export const products: Product[] = [
  make('compacto', 'Compacto',
    'Nosso modelo mais compacto. Ideal para espaços menores e pessoas de menor estatura.',
    ['Sistema LIFT', 'Ideal para espaços menores', 'Ideal para pessoas de menor estatura'],
    'Corano'),
  make('medio', 'Médio',
    'Tamanho intermediário. Atende à maioria dos pacientes com conforto e praticidade.',
    ['Sistema LIFT', 'Atende à maioria dos pacientes', 'Conforto e praticidade'],
    'Suede'),
  make('grande', 'Grande',
    'Mais amplitude e conforto. Disponível em mais de uma opção de cor.',
    ['Sistema LIFT', 'Mais amplitude e conforto', 'Disponível em mais de uma opção de cor'],
    'Corano'),
  make('extra-grande', 'Extra Grande',
    'Nosso maior modelo. Máximo conforto e amplitude para maior porte físico.',
    ['Sistema LIFT', 'Máximo conforto e amplitude', 'Para maior porte físico'],
    'Suede'),
]
