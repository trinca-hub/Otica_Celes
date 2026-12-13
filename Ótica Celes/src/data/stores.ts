import type { Store } from '@/types/content';

/**
 * Unidades físicas. Dados preliminares levantados em fontes públicas —
 * confirmar endereço, CEP, telefone, horários e Place IDs antes da publicação.
 *
 * Divergências conhecidas (ver CONTENT_VALIDATION.md):
 *  - Loja 02: o diretório eNoroeste informa CEP 16703-000; o briefing, 15700-022.
 *  - Loja 01: sábado das 09h às 13h (briefing) — Loja 02: 08h às 13h.
 */
export const stores: Store[] = [
  {
    id: 'loja-01',
    name: 'Celes — Loja 01',
    shortName: 'Loja 01',
    street: 'Avenida Francisco Jalles',
    number: '2368',
    district: 'Centro',
    city: 'Jales',
    state: 'SP',
    phone: '551736243333',
    hours: [
      { days: [1, 2, 3, 4, 5], opens: '08:00', closes: '18:00' },
      { days: [6], opens: '09:00', closes: '13:00' },
    ],
    placeId: 'ChIJJSj1E5QvmJQROibEjzkVF3A',
    verified: { address: false, postalCode: false, phone: false, hours: false, placeId: false },
  },
  {
    id: 'loja-02',
    name: 'Celes — Loja 02',
    shortName: 'Loja 02',
    street: 'Avenida Francisco Jalles',
    number: '2337',
    district: 'Centro',
    city: 'Jales',
    state: 'SP',
    postalCode: '15700-022',
    phone: '551736243333',
    hours: [
      { days: [1, 2, 3, 4, 5], opens: '08:00', closes: '18:00' },
      { days: [6], opens: '08:00', closes: '13:00' },
    ],
    placeId: 'ChIJ43nfh0MvmJQRGAIGaC0SqJA',
    verified: { address: false, postalCode: false, phone: false, hours: false, placeId: false },
  },
];
