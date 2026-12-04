// Rotas por hash (funcionam no GitHub Pages sem servidor).
// FASE 2 — migração para rotas reais (não feita neste PR, ver PR):
// as URLs reais estão em `realRoutes` abaixo, mas o site ainda usa hash.
// Para migrar: trocar `routes` por `realRoutes`, trocar useRoute por
// BrowserRouter (react-router), e adicionar public/404.html com fallback
// para o GitHub Pages. Atenção: só a migração não resolve o preview por
// modelo no WhatsApp — o rastreador não executa JS; para título/imagem
// próprios por modelo é preciso pré-renderização (ou hospedagem com SSR).
export const routes = {
  simulator: '#/simular',
  model: (slug: string) => `#/poltronas/${slug}`,
  reserve: (slug: string) => `#/poltronas/${slug}/reserva`,
}
// URLs reais planejadas (domínio final: https://poltroconfort.com.br).
// Usadas no sitemap.xml e no plano de migração; ainda não ativas no site.
export const realRoutes = {
  home: '/',
  simulator: '/simular',
  model: (slug: string) => `/poltronas/${slug}`,
  reserve: (slug: string) => `/poltronas/${slug}/reserva`,
}
export const SITE_URL = 'https://poltroconfort.com.br'
