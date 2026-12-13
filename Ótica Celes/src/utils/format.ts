import type { Store } from '@/types/content';

/** Só os dígitos de um texto. */
export const digits = (value: string): string => value.replace(/\D+/g, '');

/**
 * Formata telefones brasileiros a partir do número internacional.
 * 551736243333 → (17) 3624-3333 · 5517996022120 → (17) 99602-2120
 */
export function formatPhone(international: string): string {
  const d = digits(international).replace(/^55/, '');
  const ddd = d.slice(0, 2);
  const local = d.slice(2);
  if (local.length === 9) return `(${ddd}) ${local.slice(0, 5)}-${local.slice(5)}`;
  if (local.length === 8) return `(${ddd}) ${local.slice(0, 4)}-${local.slice(4)}`;
  return international;
}

/** Link discável no padrão E.164. */
export const telHref = (international: string): string => `tel:+${digits(international)}`;

/** "Avenida Francisco Jalles, 2368" */
export const streetLine = (store: Store): string => `${store.street}, ${store.number}`;

/** "Centro, Jales – SP" (+ CEP quando houver). */
export const cityLine = (store: Store, withPostalCode = true): string =>
  `${store.district}, ${store.city} – ${store.state}${withPostalCode && store.postalCode ? `, ${store.postalCode}` : ''}`;

/** Endereço completo em uma linha, usado em mapas e rotas. */
export const fullAddress = (store: Store): string =>
  `${store.street}, ${store.number} - ${store.district}, ${store.city} - ${store.state}${store.postalCode ? `, ${store.postalCode}` : ''}, Brasil`;
