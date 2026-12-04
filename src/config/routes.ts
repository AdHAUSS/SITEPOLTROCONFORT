// Rotas por hash (funcionam no GitHub Pages sem servidor).
export const routes = {
  simulator: '#/simular',
  model: (slug: string) => `#/poltronas/${slug}`,
  reserve: (slug: string) => `#/poltronas/${slug}/reserva`,
}
