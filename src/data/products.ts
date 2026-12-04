import a from '../assets/poltrona-a.webp'
import b from '../assets/poltrona-lift.webp'
export interface Product { slug: string; name: string; description: string; features: string[]; image?: string; provisional: boolean }
// Modelos ILUSTRATIVOS. Edite, adicione ou remova itens sem mexer na interface.
export const products: Product[] = [
  { slug: 'modelo-a', name: 'Modelo A', description: 'Descrição provisória do modelo, a ser definida pela Poltroconfort.', features: ['Sistema LIFT', 'Característica a confirmar', 'Característica a confirmar'], image: a, provisional: true },
  { slug: 'modelo-b', name: 'Modelo B', description: 'Descrição provisória do modelo, a ser definida pela Poltroconfort.', features: ['Sistema LIFT', 'Característica a confirmar', 'Característica a confirmar'], image: b, provisional: true },
  { slug: 'modelo-c', name: 'Modelo C', description: 'Descrição provisória do modelo, a ser definida pela Poltroconfort.', features: ['Sistema LIFT', 'Característica a confirmar', 'Característica a confirmar'], provisional: true },
]
