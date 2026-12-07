import { images } from '../config/images'
// Páginas de procedimentos (PR #14, 6 dez 2026): uma por card da seção
// "Para quem é", cada uma com URL própria (/para-quem/<slug>), título, texto
// e FAQ próprios, para o Google encontrar o site por buscas como "poltrona
// pós cirurgia plástica" ou "poltrona para idoso levantar".
// Conteúdo aprofundado (PR #43, 7 dez 2026, aprovado pela Sheila): blocos
// com ícones por situação, faixa "O que está incluído" e FAQ ampliada, a
// partir de pesquisa na internet sobre o uso da poltrona em cada caso
// (posição Fowler 30–45° no pós-operatório de abdômen, quadril acima do
// joelho na prótese, mamadas de 20–40 minutos no pós-parto, LIFT contra
// quedas em idosos).
// Limites: sem recomendação médica e sem inventar dados da cliente — o
// texto descreve conforto e apoio, no tom "pode ajudar / favorece,
// conforme a orientação da equipe médica". Nada de promessa de prevenir
// trombose ou abertura de pontos. A diferença entre os modelos é o
// tamanho — a orientação nas páginas é por tamanho e espaço, e a escolha
// final é na simulação. Preços não aparecem aqui: estão no catálogo e no
// simulador. Não entraram: FAQ de drenos, acionamento elétrico em todos
// os modelos e as afirmações do reel (controle remoto em todos os
// modelos, massagem, zero-gravity, bolsa tote, "Linfa impermeável" e
// drenagem linfática) — só com confirmação da Patrícia.
export interface ProcedureBenefit { icon: string; title: string; text: string }
export interface Procedure {
  slug: string
  menuLabel: string
  title: string
  meta: string
  headline: string
  intro: string
  benefitsHeading: string
  benefits: ProcedureBenefit[]
  // Nota de segurança (só onde existe): aparece como aviso abaixo dos blocos.
  note?: string
  faq: { q: string; a: string }[]
  image: string
  imageAlt: string
  // Versão celular da foto (PR #48, A7): a página mostra a foto em 16:9
  // no celular, então servir a foto de 1920 px era peso morto. No
  // computador continua a foto larga; no celular, a versão mobile.
  mobileImage: string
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
    meta: 'Aluguel de poltrona pós-operatório em SP: sistema LIFT, posição semi-sentada e pernas elevadas, com entrega e instalação. Para abdominoplastia, mamoplastia e lipoaspiração.',
    headline: 'Recuperação em casa, com conforto e sem esforço.',
    intro: 'Depois de uma cirurgia, levantar e sentar várias vezes ao dia vira um esforço. A poltrona com sistema LIFT ajuda nesse movimento: ela inclina para frente na hora de levantar e volta devagar na hora de sentar, sem forçar o corpo.',
    benefitsHeading: 'Por que a poltrona faz diferença no pós-operatório',
    benefits: [
      { icon: 'armchair', title: 'Por que a posição importa', text: 'Tronco elevado entre 30° e 45° e joelhos levemente flexionados podem ajudar a aliviar a tensão na cicatriz, conforme a orientação da sua equipe médica. Pernas elevadas favorecem o retorno venoso e podem ajudar contra o inchaço.' },
      { icon: 'arrowUp', title: 'O momento mais difícil é levantar', text: 'O sistema LIFT inclina o assento para a frente e deixa a pessoa quase em pé, sem forçar abdômen, braços ou pernas. A elevação gradual acontece devagar, para o corpo se adaptar ao movimento.' },
      { icon: 'home', title: 'Um lugar só para a recuperação', text: 'Posição mantida sem pilha de travesseiros. Descanso, refeição e visitas no mesmo lugar — e independência sem depender de alguém para cada levante.' },
      { icon: 'moon', title: 'Descanso sem ir para a cama', text: 'Dá para reclinar e cochilar durante o dia sem precisar deitar e levantar da cama várias vezes.' },
    ],
    faq: [
      { q: 'Qual é o período mínimo de locação?', a: minDays },
      { q: 'Posso dormir na poltrona?', a: 'A poltrona reclina e dá para cochilar semi-reclinada nela. Dormir a noite toda na poltrona depende da orientação da sua equipe médica — pergunte a ela sobre a posição e o tempo de uso.' },
      { q: 'A entrega e a instalação estão incluídas?', a: 'Sim. A entrega, a instalação e a orientação de uso fazem parte da locação, em São Paulo capital e região.' },
      { q: 'Como escolho o tamanho da poltrona?', a: 'A diferença entre os modelos é o tamanho — escolha o que cabe no seu espaço e no seu corpo. Veja os 4 modelos no catálogo e simule a locação.' },
    ],
    image: images.heroSlides[0].src,
    imageAlt: 'Mulher em pós-operatório descansando reclinada na poltrona',
    mobileImage: images.heroSlides[0].mobileSrc,
    pos: '25% 0%',
  },
  {
    slug: 'ortopedia',
    menuLabel: 'Ortopedia',
    title: 'Poltrona para ortopedia — quadril, joelho e coluna',
    meta: 'Aluguel de poltrona para recuperação ortopédica em SP: sistema LIFT, assento firme e pernas elevadas. Para quadril, joelho e coluna, com entrega e instalação.',
    headline: 'Sentar e levantar sem forçar quadril, joelho e coluna.',
    intro: 'Na recuperação de quadril, joelho ou coluna, o movimento de sentar e levantar é o que mais pesa no dia a dia. A poltrona com sistema LIFT faz esse movimento por você: ela inclina para frente e ajuda a levantar, e desce devagar na hora de sentar.',
    benefitsHeading: 'Por que a poltrona ajuda na recuperação ortopédica',
    benefits: [
      { icon: 'armchair', title: 'Sentar e levantar sem afundar', text: 'Assento firme e braços firmes para apoiar. O sistema LIFT ajuda a transição sem "despencar" no assento.' },
      { icon: 'bone', title: 'Quadril: quadril acima do joelho', text: 'Evite cadeiras baixas em que o quadril afunda abaixo do joelho. O assento firme, na altura certa, mantém o quadril acima dos joelhos.' },
      { icon: 'footprints', title: 'Joelho: elevação com cuidado', text: 'Elevar a perna pode ajudar contra o inchaço, mas o joelho precisa estender: use em períodos curtos e siga os exercícios de extensão indicados pelo seu fisioterapeuta, sem passar o dia inteiro com o joelho dobrado.' },
      { icon: 'refreshCw', title: 'Coluna: mudar de posição', text: 'O reclínio ajustável distribui o peso e permite alternar sentado e reclinado ao longo do dia.' },
    ],
    faq: [
      { q: 'Qual é o período mínimo de locação?', a: minDays },
      { q: 'A poltrona substitui a fisioterapia?', a: 'Não. A poltrona é uma ferramenta de apoio: caminhadas, exercícios e as orientações da sua equipe médica continuam valendo.' },
      { q: 'A entrega e a instalação estão incluídas?', a: 'Sim. A entrega, a instalação e a orientação de uso fazem parte da locação, em São Paulo capital e região.' },
      { q: 'Como escolho o tamanho da poltrona?', a: 'A diferença entre os modelos é o tamanho — escolha o que cabe no seu espaço e no seu corpo. Veja os 4 modelos no catálogo e simule a locação.' },
    ],
    image: images.ortopedia.src,
    imageAlt: images.ortopedia.alt,
    mobileImage: images.ortopediaMobile.src,
    pos: '30% 0%',
  },
  {
    slug: 'pos-parto',
    menuLabel: 'Pós-parto',
    title: 'Poltrona pós-parto e amamentação',
    meta: 'Aluguel de poltrona pós-parto e amamentação em SP: apoio lombar, braços na altura certa e sistema LIFT. Entrega e instalação em São Paulo e região.',
    headline: 'Descanso e aconchego no pós-parto e na amamentação.',
    intro: 'No pós-parto, a poltrona vira o lugar da casa para descansar, amamentar e ficar pertinho do bebê: apoio para as pernas e para as costas, e o sistema LIFT para levantar e sentar sem esforço, mesmo segurando o bebê.',
    benefitsHeading: 'Por que a poltrona ajuda no pós-parto e na amamentação',
    benefits: [
      { icon: 'baby', title: 'Amamentar sem curvar a coluna', text: 'Encosto alto e apoio lombar mantêm a coluna ereta. Braços apoiados seguram o bebê sem tensionar os ombros por 20 a 40 minutos.' },
      { icon: 'heart', title: 'Depois da cesárea', text: 'O reclínio distribui o peso e pode aliviar a pressão sobre a cicatriz e o assoalho pélvico ao sentar e levantar, conforme a orientação da sua equipe médica.' },
      { icon: 'moon', title: 'Pés elevados e madrugadas', text: 'Apoio para as pernas pode ajudar contra o inchaço do puerpério. Um canto fixo perto do berço reduz os deslocamentos noturnos.' },
      { icon: 'heart', title: 'Um canto só para vocês', text: 'Um lugar fixo e calmo para amamentar cria rotina e vínculo: o bebê associa aquele canto ao momento de calma, e você tem um espaço seu no quarto.' },
    ],
    note: 'Segurança: amamente sentada em posição correta e evite dormir profundamente com o bebê na poltrona.',
    faq: [
      { q: 'Qual é o período mínimo de locação?', a: minDays },
      { q: 'Serve para parto normal e cesárea?', a: 'Sim. Depois do parto normal, a poltrona ajuda no descanso e na amamentação; depois da cesárea, o reclínio e o sistema LIFT tiram a pressão da cicatriz ao sentar e levantar. A escolha do tamanho é por espaço e porte.' },
      { q: 'Por quanto tempo alugar?', a: 'O período mínimo é de 7 dias e o máximo é de 30 dias. Você escolhe o período na simulação conforme a sua rotina — e pode falar com um especialista no WhatsApp se precisar de mais tempo.' },
      { q: 'A entrega e a instalação estão incluídas?', a: 'Sim. A entrega, a instalação e a orientação de uso fazem parte da locação, em São Paulo capital e região.' },
      { q: 'Como escolho o tamanho da poltrona?', a: 'A diferença entre os modelos é o tamanho — escolha o que cabe no seu espaço e no seu corpo. Veja os 4 modelos no catálogo e simule a locação.' },
    ],
    image: images.heroSlides[2].src,
    imageAlt: 'Mãe com o bebê no colo descansando na poltrona no quarto do bebê',
    mobileImage: images.heroSlides[2].mobileSrc,
    pos: '75% 0%',
  },
  {
    slug: 'idosos',
    menuLabel: 'Idosos',
    title: 'Poltrona para idosos e mobilidade reduzida',
    meta: 'Aluguel de poltrona para idosos em SP: sistema LIFT para levantar sem esforço, mais autonomia e segurança. Entrega e instalação em São Paulo e região.',
    headline: 'Levantar com segurança, sem esforço.',
    intro: 'Para quem tem dificuldade para levantar e sentar, a poltrona com sistema LIFT devolve autonomia no dia a dia: ela inclina para frente na hora de levantar e desce devagar na hora de sentar, sem forçar o corpo — mais segurança e mais conforto.',
    benefitsHeading: 'Por que a poltrona faz diferença para idosos',
    benefits: [
      { icon: 'arrowUp', title: 'O difícil não é ficar sentado — é levantar', text: 'Joelhos doloridos, pouca força nas pernas e desequilíbrio transformam a poltrona comum em obstáculo. O LIFT eleva e inclina o assento para a frente até a pessoa ficar quase em pé.' },
      { icon: 'accessibility', title: 'Menos esforço, mais autonomia', text: 'Levantar sem precisar de ajuda a cada vez. O cuidador acompanha, mas o gesto fica mais simples e seguro.' },
      { icon: 'armchair', title: 'Um lugar para o dia inteiro', text: 'Reclínio para descansar, ler e assistir TV. Apoio para as pernas.' },
      { icon: 'ruler', title: 'Antes de escolher', text: 'Meça a pessoa e o espaço: pés apoiados no chão, braços firmes, tomada por perto e espaço para o mecanismo abrir. O lift não substitui avaliação profissional quando a pessoa não sustenta o próprio peso.' },
    ],
    faq: [
      { q: 'Qual é o período mínimo de locação?', a: minDays },
      { q: 'O lift substitui a avaliação profissional?', a: 'Não. Se a pessoa não sustenta o próprio peso ou tem dificuldade de equilíbrio importante, a escolha da poltrona deve passar por avaliação profissional. O sistema LIFT ajuda no gesto de levantar, mas não substitui o acompanhamento.' },
      { q: 'A entrega e a instalação estão incluídas?', a: 'Sim. A entrega, a instalação e a orientação de uso fazem parte da locação, em São Paulo capital e região.' },
      { q: 'Como escolho o tamanho da poltrona?', a: 'A diferença entre os modelos é o tamanho — escolha o que cabe no seu espaço e no seu corpo. Veja os 4 modelos no catálogo e simule a locação.' },
    ],
    image: images.heroSlides[1].src,
    imageAlt: 'Idoso sorrindo ao se levantar da poltrona com o sistema LIFT',
    mobileImage: images.heroSlides[1].mobileSrc,
    pos: '30% 0%',
  },
]
