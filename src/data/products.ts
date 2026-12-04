import { images } from '../config/images'
export interface Product { slug: string; name: string; description: string; longDescription: string; features: string[]; specs: { label: string; value: string }[]; gallery: string[]; provisional: boolean }
const TBD = 'A definir'
// Modelos ILUSTRATIVOS. Edite os textos (ou passe só o que mudar no 3º argumento) sem mexer na interface.
const make = (slug: string, name: string, o: Partial<Product> = {}): Product => ({
  slug, name, provisional: true, gallery: images.products[slug],
  description: 'Descrição provisória do modelo, a ser definida pela Poltroconfort.',
  longDescription: 'Texto provisório. Aqui entra a descrição completa do modelo, escrita pela Poltroconfort: conforto, acabamento e para quem ele é indicado.',
  features: ['Sistema LIFT', 'Característica a confirmar', 'Característica a confirmar'],
  specs: [{ label: 'Dimensões', value: TBD }, { label: 'Revestimento', value: TBD }, { label: 'Capacidade de peso', value: TBD }, { label: 'Acionamento', value: TBD }],
  ...o,
})
export const products: Product[] = [make('modelo-a', 'Modelo A'), make('modelo-b', 'Modelo B'), make('modelo-c', 'Modelo C')]
