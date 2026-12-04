// Regras comerciais centralizadas. VALORES FICTÍCIOS: substituir pelos reais.
// Locação mínima: 5 dias (definido pela Sheila em 4 dez 2026).
export const MIN_RENTAL_DAYS = 5
export const commercial = {
  placeholder: true,
  currency: 'BRL',
  rental: { inclusiveEnd: true, minDays: MIN_RENTAL_DAYS }, // true: início e término contam como diárias
  // Diárias por modelo (R$ por dia). Extra Grande = 55 PROVISÓRIO, a confirmar —
  // igual ao Grande até a Patrícia confirmar o valor real. Não lançar com este valor sem confirmar.
  dailyRate: { compacto: 45, medio: 50, grande: 55, 'extra-grande': 55 } as Record<string, number>,
  // Frete: valor base + valor por faixa de distância do centro de SP (muda a cada stepKm)
  shipping: { origin: 'Centro de São Paulo', stepKm: 10, baseFee: 40, feePerStep: 15, maxKm: 60 },
  // Taxa da máquina no crédito parcelado (2x a 9x), repassada ao cliente. O desconto do Pix é igual a ela.
  payment: { machineFeePercent: 4, minInstallments: 2, maxInstallments: 9 },
}
