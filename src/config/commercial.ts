// Regras comerciais centralizadas. VALORES FICTÍCIOS (zerados): substituir pelos reais.
// Ponto de integração do futuro simulador: lib/quote.ts consumirá este arquivo.
export const commercial = {
  placeholder: true,
  currency: 'BRL',
  periods: [
    { id: '7d', label: '7 dias', days: 7 },
    { id: '15d', label: '15 dias', days: 15 },
    { id: '30d', label: '30 dias', days: 30 },
  ],
  prices: { 'modelo-a': { '7d': 0, '15d': 0, '30d': 0 }, 'modelo-b': { '7d': 0, '15d': 0, '30d': 0 }, 'modelo-c': { '7d': 0, '15d': 0, '30d': 0 } } as Record<string, Record<string, number>>,
  shipping: { mode: 'por-cep' as const, baseFee: 0 },
  payment: [{ id: 'pix', label: 'Pix', adjustmentPercent: 0 }, { id: 'cartao', label: 'Cartão', adjustmentPercent: 0 }],
}
