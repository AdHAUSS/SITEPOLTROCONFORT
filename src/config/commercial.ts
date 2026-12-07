// Regras comerciais centralizadas. Valores REAIS da tabela "Planos de
// Locação" da Patrícia (imagem enviada pela Sheila em 7 dez 2026): o preço
// depende só da quantidade de dias — igual para todas as poltronas — e a
// diária cai quanto maior o período.
// Locação mínima: 7 dias; máxima: 30 dias (definido pela Sheila em 7 dez 2026).
export const MIN_RENTAL_DAYS = 7
export const MAX_RENTAL_DAYS = 30
// Planos da tabela (dias → total em R$). Para quantidades de dias entre dois
// planos, o total é interpolado linearmente entre eles e arredondado para
// reais inteiros (ver rentalTotal em src/lib/quote.ts).
export const rentalPlans = [
  { days: 7, total: 450 },
  { days: 10, total: 550 },
  { days: 15, total: 600 },
  { days: 20, total: 650 },
  { days: 30, total: 700 },
]
export const commercial = {
  currency: 'BRL',
  rental: { inclusiveEnd: true, minDays: MIN_RENTAL_DAYS, maxDays: MAX_RENTAL_DAYS, plans: rentalPlans }, // true: início e término contam como diárias
  // Frete: NÃO é calculado no site. O operador calcula ao receber a reserva
  // pelo WhatsApp (decisão da Sheila em 7 dez 2026). O cliente continua
  // informando o endereço de entrega, que vai na mensagem da reserva.
  // Pagamento: Pix sem desconto; débito à vista; crédito em até 3x sem juros.
  // O valor é o mesmo em qualquer forma de pagamento.
  payment: { minInstallments: 1, maxInstallments: 3 },
}
