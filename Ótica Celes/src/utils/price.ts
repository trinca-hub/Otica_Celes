export const PRICE_ON_REQUEST = 'Consulte o valor';

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

/** Preço em reais, ou "Consulte o valor" quando não informado. */
export function formatPrice(price?: number | null): string {
  if (typeof price !== 'number' || !Number.isFinite(price) || price <= 0) return PRICE_ON_REQUEST;
  // Intl usa espaço não separável entre "R$" e o valor; normalizamos para espaço comum.
  return brl.format(price).replace(/[\u00a0\u202f]/g, ' ');
}
