// Regras comerciais centralizadas. VALORES FICTÍCIOS: substituir pelos reais.
export const commercial = {
  placeholder: true,
  currency: 'BRL',
  rental: { inclusiveEnd: true }, // true: início e término contam como diárias
  dailyRate: { 'modelo-a': 45, 'modelo-b': 50, 'modelo-c': 55 } as Record<string, number>, // R$ por dia
  // Frete: valor base + valor por faixa de distância do centro de SP (muda a cada stepKm)
  shipping: { origin: 'Centro de São Paulo', stepKm: 10, baseFee: 40, feePerStep: 15, maxKm: 60 },
  // Taxa da máquina no crédito parcelado (2x a 9x), repassada ao cliente. O desconto do Pix é igual a ela.
  payment: { machineFeePercent: 4, minInstallments: 2, maxInstallments: 9 },
}
