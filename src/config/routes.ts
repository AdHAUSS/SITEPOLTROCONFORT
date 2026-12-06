// Rotas reais (PR #14, 6 dez 2026 — migração da fase 2, sem react-router:
// History API + interceptação de cliques em useRoute.ts). Antes o site usava
// rotas por hash (#/simular, #/poltronas/<slug>), que o Google não vê como
// páginas separadas. Agora cada página tem sua URL própria, que resolve no
// GitHub Pages graças ao public/404.html (fallback SPA) e está no sitemap.
// Atenção: só a migração não resolve o preview por modelo no WhatsApp — o
// rastreador não executa JS; para título/imagem próprios por modelo é preciso
// pré-renderização (ou hospedagem com SSR).
export const routes = {
  home: '/',
  simulator: '/simular',
  model: (slug: string) => `/poltronas/${slug}`,
  reserve: (slug: string) => `/poltronas/${slug}/reserva`,
  procedure: (slug: string) => `/para-quem/${slug}`,
  privacy: '/privacidade',
  terms: '/termos',
  cancellation: '/cancelamento',
}
// Âncoras de seção da página inicial (o link inclui a rota da home).
export const anchors = {
  inicio: '/#inicio',
  poltronas: '/#poltronas',
  paraQuem: '/#para-quem-e',
  comoFunciona: '/#como-funciona',
  diferenciais: '/#diferenciais',
  duvidas: '/#duvidas',
  contato: '/#contato',
}
export const SITE_URL = 'https://poltroconfort.com.br'
