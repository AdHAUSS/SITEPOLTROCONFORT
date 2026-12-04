import { brand } from '../config/brand'
// Gera o link do WhatsApp. Sem número configurado, cai no bloco de contato da página.
export function ctaHref(message = 'Olá! Gostaria de simular a locação de uma poltrona.') {
  return brand.whatsappNumber ? `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(message)}` : '#contato'
}
