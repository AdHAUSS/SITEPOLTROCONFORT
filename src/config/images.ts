// Todos os espaços de imagem do site. Troque o arquivo em public/images (ver LEIA-ME.txt) ou o caminho aqui.
// fit: 'cover' = fotografia preenchendo o quadro | 'contain' = recorte de produto com margem.
export type Fit = 'cover' | 'contain'
// PR #16 — caminho absoluto a partir da raiz do site, e não relativo ('./').
// O BASE_URL do Vite é './', então './images/foto.webp' resolvia em relação
// à URL da página: na home funcionava, mas nas páginas com rota real
// (/para-quem/pos-parto, /poltronas/compacto) virava
// /para-quem/images/foto.webp — que não existe — e a imagem quebrava,
// mostrando só o texto alternativo (print da Sheila, página de pós-parto).
// Agora o caminho é /SITEPOLTROCONFORT/images/... no GitHub Pages e
// /images/... no domínio final, e funciona em qualquer rota.
function appRoot(): string {
  if (typeof location === 'undefined') return '/'
  return location.pathname === '/SITEPOLTROCONFORT' || location.pathname.startsWith('/SITEPOLTROCONFORT/')
    ? '/SITEPOLTROCONFORT/'
    : '/'
}
const u = (f: string) => `${appRoot()}images/${f}`
// ATENÇÃO (4 dez 2026): cada modelo tem UMA foto real por enquanto.
// As fotos dos modelos foram renomeadas no PR #45 (compacto/medio/grande/
// extra-grande.webp); as antigas modelo-a/b/c.webp continuam sem uso.
export const images = {
  hero: { src: u('hero.webp'), alt: 'Paciente se levantando com apoio do sistema LIFT de uma poltrona', fit: 'contain' as Fit },
  // Carrossel do banner (PR #5, 5 dez 2026): 3 fotos geradas por IA, enviadas
  // pela Sheila. Versão mobile (PR #14, 6 dez 2026): mesma cena em vertical
  // 768x1376, usada pelo <picture> abaixo de 768 px; a larga 1920x820
  // continua no desktop. mobileSrc é a foto vertical da mesma cena.
  // pela Sheila, otimizadas para WebP (~100-150 KB cada). A 1ª é a principal
  // e mantém o texto atual do site; as outras 2 têm chamada própria, aprovada
  // pela Sheila. flip: espelha a foto para a pessoa ficar à direita e o
  // texto à esquerda, como na referência com gradiente azul da marca.
  heroSlides: [
    {
      src: u('hero-pos-operatorio.webp'),
      mobileSrc: u('hero-pos-operatorio-mobile.webp'),
      alt: 'Mulher em pós-operatório descansando reclinada na poltrona',
      headline: 'Mais conforto e praticidade durante sua recuperação.',
      sub: 'Locação de poltronas pós-cirúrgicas com sistema LIFT, entrega, instalação e orientação de uso em São Paulo e região.',
      flip: true,
      // Ponto focal da foto (PR #6): a cabeça da modelo fica perto do topo
      // da imagem e, em telas largas, o object-cover cortava o topo.
      // 0% vertical = o corte vai todo para baixo (chão/tapete); 80% horizontal
      // = a pessoa (à direita, depois do flip) fica no enquadramento.
      pos: '20% 0%',
    },
    {
      src: u('hero-idoso.webp'),
      mobileSrc: u('hero-idoso-mobile.webp'),
      alt: 'Idoso sorrindo ao se levantar da poltrona com o sistema LIFT',
      headline: 'Levantar com segurança, sem esforço.',
      sub: 'O sistema LIFT ajuda a levantar e sentar sem forçar o corpo — mais autonomia e mais conforto para idosos e para quem está se recuperando.',
      flip: true,
      pos: '25% 0%',
    },
    {
      src: u('hero-pos-parto.webp'),
      mobileSrc: u('hero-pos-parto-mobile.webp'),
      alt: 'Mãe com o bebê no colo descansando na poltrona no quarto do bebê',
      headline: 'Descanso e aconchego no pós-parto e na amamentação.',
      sub: 'Um lugar confortável para descansar, amamentar e ficar pertinho do bebê, com apoio para as pernas e para as costas.',
      flip: false,
      pos: '85% 0%',
    },
  ],
  about: { src: u('entrega.webp'), alt: 'Equipe PoltroConfort com a van de entrega, levando a poltrona até a casa da cliente', fit: 'contain' as Fit },
  // Foto da página de ortopedia (PR #43): mulher com joelheira ortopédica
  // descansando com a perna elevada na poltrona, enviada pela Sheila em
  // 7 dez 2026. 1919x820, mesmo formato das fotos do banner.
  ortopedia: { src: u('ortopedia.webp'), alt: 'Mulher com joelheira ortopédica descansando com a perna elevada na poltrona' },
  // Versão celular da ortopedia (PR #48, A7/M8): a página mostra a foto em
  // 16:9 no celular (~390 px de largura), então a versão de 1919 px era
  // peso morto — 768x432, mesmo recorte da foto original.
  ortopediaMobile: { src: u('ortopedia-mobile.webp'), alt: 'Mulher com joelheira ortopédica descansando com a perna elevada na poltrona' },
  spotlight: { src: u('ambiente.webp'), alt: 'Ambiente residencial com poltrona PoltroConfort', fit: 'cover' as Fit },
  // Galeria de cada modelo (1 foto real cada, por enquanto). A foto também aparece no card do catálogo.
  // Otimização (PR #45, 7 dez 2026): os JPEGs originais do WhatsApp foram
  // convertidos para WebP e reduzidos para 800 px de largura (o card exibe
  // com ~500 px), com nomes simples — as fotos são as mesmas, só mais leves.
  products: {
    compacto: [u('compacto.webp')],
    medio: [u('medio.webp')],
    grande: [u('grande.webp')],
    'extra-grande': [u('extra-grande.webp')],
  } as Record<string, string[]>,
  // Miniaturas do simulador (PR #48, M10): os botões de modelo exibem a
  // foto com 80x64 px — antes baixavam a foto de 800 px (~349 KB no total).
  // As miniaturas têm 160 px de largura (~8–15 KB cada).
  thumbs: {
    compacto: u('compacto-thumb.webp'),
    medio: u('medio-thumb.webp'),
    grande: u('grande-thumb.webp'),
    'extra-grande': u('extra-grande-thumb.webp'),
  } as Record<string, string>,
  productFit: 'cover' as Fit,
}
