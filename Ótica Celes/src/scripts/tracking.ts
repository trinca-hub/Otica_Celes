/**
 * Eventos de conversão para o Google Analytics 4.
 *
 * - Sem PUBLIC_GA_MEASUREMENT_ID, ou sem consentimento, `track()` não faz nada.
 * - Cliques em elementos com `data-track="<evento>"` são enviados automaticamente,
 *   com os atributos `data-track-*` como parâmetros (ex.: data-track-department).
 * - Nunca enviamos dados pessoais, números de clientes ou textos de mensagens.
 */

export type TrackEvent =
  | 'whatsapp_click'
  | 'whatsapp_department_select'
  | 'instagram_click'
  | 'directions_click'
  | 'phone_click'
  | 'product_view'
  | 'catalog_filter'
  | 'service_click'
  | 'store_select'
  | 'reviews_click'
  | 'department_click'
  | 'hero_cta'
  | 'product_share';

type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const debug = typeof location !== 'undefined' && new URLSearchParams(location.search).has('debug_analytics');

export function track(event: TrackEvent, params: Params = {}): void {
  const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== ''));
  if (debug) console.info('[analytics]', event, clean);
  window.gtag?.('event', event, clean);
}

const toParamName = (key: string) =>
  key
    .replace(/^track/, '')
    .replace(/^[A-Z]/, (c) => c.toLowerCase())
    .replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);

document.addEventListener(
  'click',
  (event) => {
    const el = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-track]');
    if (!el) return;
    const name = el.dataset.track as TrackEvent;
    const params: Params = {};
    for (const [key, value] of Object.entries(el.dataset)) {
      if (key.startsWith('track') && key !== 'track') params[toParamName(key)] = value;
    }
    track(name, params);
  },
  { capture: true },
);
