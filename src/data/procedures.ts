import { images } from '../config/images'
// Páginas de procedimentos (PR #14, 6 dez 2026): uma por card da seção
// "Para quem é", cada uma com URL própria (/para-quem/<slug>), título, texto
// e FAQ próprios, para o Google encontrar o site por buscas como "poltrona
// pós cirurgia plástica" ou "poltrona para idoso levantar".
// Limites: sem recomendação médica e sem inventar dados da cliente. A
// diferença entre os modelos é o tamanho — a orientação nas páginas é por
// tamanho e espaço, e a escolha final é na simulação. Preços não aparecem
// aqui: estão no catálogo e no simulador.
export interface Procedure {
  slug: string
  menuLabel: string
  title: string
  meta: string
  headline: string
  intro: string
  paragraphs: string[]
  bullets: string[]
  faq: { q: string; a: string }[]
  image: string
  imageAlt: string
  // Ponto focal da foto (PR #16): a página mostra a foto em 21:9 no
  // computador e em 16:9 no celular, que corta as laterais. O pos mantém a
  // pessoa no enquadramento no celular. Medido na foto original, sem flip.
  pos: string
}
const minDays = 'O período mínimo de locação é de 7 dias. O máximo é de 30 dias.'
export const procedures: Procedure[] = [
  {
    slug: 'pos-operatorio',
    menuLabel: 'Pós-operatório',
    title: 'Poltrona pós-operatório e cirurgia plástica',
    meta: 'Locação de poltrona pós-operatório e cirurgia plástica com sistema LIFT, entrega, instalação e orientação de uso em São Paulo e região.',
    headline: 'Recuperação em casa, com conforto e sem esforço.',
    intro: 'Depois de uma cirurgia, levantar e sentar várias vezes ao dia vira um esforço. A poltrona com sistema LIFT ajuda nesse movimento: ela inclina para frente na hora de levantar e volta devagar na hora de sentar, sem forçar o corpo.',
    paragraphs: [
      'A locação cobre o período da recuperação em casa: a gente entrega, instala e orienta como usar. Quando o período termina, a gente retira. Você não precisa comprar uma poltrona para usar por algumas semanas.',
      'O ambiente também conta: um lugar fixo e confortável para descansar entre um cuidado e outro, com apoio para as pernas e para as costas, ajuda a passar o dia com mais tranquilidade.',
    ],
    bullets: ['Sistema LIFT para levantar e sentar sem esforço', 'Entrega, instalação e orientação de uso', 'Poltronas higienizadas'],
    faq: [
      { q: 'Qual é o período mínimo de locação?', a: minDays },
      { q: 'A entrega e a instalação estão incluídas?', a: 'Sim. A entrega, a instalação e a orientação de uso fazem parte da locação, em São Paulo capital e região.' },
      { q: 'Como escolho o tamanho da poltrona?', a: 'A diferença entre os modelos é o tamanho — escolha o que cabe no seu espaço e no seu corpo. Veja os 4 modelos no catálogo e simule a locação.' },
    ],
    image: images.heroSlides[0].src,
    imageAlt: 'Mulher em pós-operatório descansando reclinada na poltrona',
    pos: '25% 0%',
  },
  {
    slug: 'ortopedia',
    menuLabel: 'Ortopedia',
    title: 'Poltrona para ortopedia — quadril, joelho e coluna',
    meta: 'Locação de poltrona para recuperação ortopédica — quadril, joelho e coluna — com sistema LIFT, entrega e instalação em São Paulo e região.',
    headline: 'Sentar e levantar sem forçar quadril, joelho e coluna.',
    intro: 'Na recuperação de quadril, joelho ou coluna, o movimento de sentar e levantar é o que mais pesa no dia a dia. A poltrona com sistema LIFT faz esse movimento por você: ela inclina para frente e ajuda a levantar, e desce devagar na hora de sentar.',
    paragraphs: [
      'A locação é por período: a gente entrega, instala e orienta como usar, e retira quando o período termina. O período mínimo de locação é de 7 dias.',
      'Como a diferença entre os modelos é o tamanho, a escolha é pelo espaço disponível em casa e pelo porte de quem vai usar — os 4 modelos têm sistema LIFT.',
    ],
    bullets: ['Sistema LIFT para levantar e sentar sem esforço', 'Entrega, instalação e orientação de uso', 'Poltronas higienizadas'],
    faq: [
      { q: 'Qual é o período mínimo de locação?', a: minDays },
      { q: 'A entrega e a instalação estão incluídas?', a: 'Sim. A entrega, a instalação e a orientação de uso fazem parte da locação, em São Paulo capital e região.' },
      { q: 'Como escolho o tamanho da poltrona?', a: 'A diferença entre os modelos é o tamanho — escolha o que cabe no seu espaço e no seu corpo. Veja os 4 modelos no catálogo e simule a locação.' },
    ],
    image: images.heroSlides[1].src,
    imageAlt: 'Idoso sorrindo ao se levantar da poltrona com o sistema LIFT',
    pos: '30% 0%',
  },
  {
    slug: 'pos-parto',
    menuLabel: 'Pós-parto',
    title: 'Poltrona pós-parto e amamentação',
    meta: 'Locação de poltrona pós-parto e amamentação com apoio para as pernas e as costas, entrega e instalação em São Paulo e região.',
    headline: 'Descanso e aconchego no pós-parto e na amamentação.',
    intro: 'No pós-parto, a poltrona vira o lugar da casa para descansar, amamentar e ficar pertinho do bebê: apoio para as pernas e para as costas, e o sistema LIFT para levantar e sentar sem esforço, mesmo segurando o bebê.',
    paragraphs: [
      'A locação é por período, com entrega, instalação e orientação de uso — e retirada no fim do período. O período mínimo de locação é de 7 dias.',
      'Como a diferença entre os modelos é o tamanho, a escolha é pelo espaço disponível em casa e pelo porte de quem vai usar.',
    ],
    bullets: ['Apoio para as pernas e para as costas', 'Sistema LIFT para levantar e sentar sem esforço', 'Entrega, instalação e orientação de uso'],
    faq: [
      { q: 'Qual é o período mínimo de locação?', a: minDays },
      { q: 'A entrega e a instalação estão incluídas?', a: 'Sim. A entrega, a instalação e a orientação de uso fazem parte da locação, em São Paulo capital e região.' },
      { q: 'Como escolho o tamanho da poltrona?', a: 'A diferença entre os modelos é o tamanho — escolha o que cabe no seu espaço e no seu corpo. Veja os 4 modelos no catálogo e simule a locação.' },
    ],
    image: images.heroSlides[2].src,
    imageAlt: 'Mãe com o bebê no colo descansando na poltrona no quarto do bebê',
    pos: '75% 0%',
  },
  {
    slug: 'idosos',
    menuLabel: 'Idosos',
    title: 'Poltrona para idosos e mobilidade reduzida',
    meta: 'Locação de poltrona para idosos e mobilidade reduzida com sistema LIFT, entrega e instalação em São Paulo e região.',
    headline: 'Levantar com segurança, sem esforço.',
    intro: 'Para quem tem dificuldade para levantar e sentar, a poltrona com sistema LIFT devolve autonomia no dia a dia: ela inclina para frente na hora de levantar e desce devagar na hora de sentar, sem forçar o corpo — mais segurança e menos dor.',
    paragraphs: [
      'A locação é por período, com entrega, instalação e orientação de uso — e retirada no fim do período. O período mínimo de locação é de 7 dias.',
      'Como a diferença entre os modelos é o tamanho, a escolha é pelo espaço disponível em casa e pelo porte de quem vai usar — os 4 modelos têm sistema LIFT.',
    ],
    bullets: ['Sistema LIFT para levantar e sentar sem esforço', 'Mais autonomia e segurança no dia a dia', 'Entrega, instalação e orientação de uso'],
    faq: [
      { q: 'Qual é o período mínimo de locação?', a: minDays },
      { q: 'A entrega e a instalação estão incluídas?', a: 'Sim. A entrega, a instalação e a orientação de uso fazem parte da locação, em São Paulo capital e região.' },
      { q: 'Como escolho o tamanho da poltrona?', a: 'A diferença entre os modelos é o tamanho — escolha o que cabe no seu espaço e no seu corpo. Veja os 4 modelos no catálogo e simule a locação.' },
    ],
    image: images.heroSlides[1].src,
    imageAlt: 'Idoso sorrindo ao se levantar da poltrona com o sistema LIFT',
    pos: '30% 0%',
  },
]
