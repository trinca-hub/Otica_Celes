import type { Store } from '@/types/content';
import { fullAddress } from './format';

/**
 * Links do Google Maps (URLs oficiais "Maps URLs", sem chave de API).
 * O Place ID só é usado depois de validado (`store.verified.placeId`);
 * até lá, tudo funciona pelo endereço completo.
 */
const usablePlaceId = (store: Store): string | undefined =>
  store.verified.placeId && store.placeId ? store.placeId : undefined;

export function directionsUrl(store: Store): string {
  const params = new URLSearchParams({ api: '1', destination: fullAddress(store) });
  const placeId = usablePlaceId(store);
  if (placeId) params.set('destination_place_id', placeId);
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

/** Abre a ficha da loja no Google Maps (onde ficam fotos e avaliações). */
export function placeUrl(store: Store): string {
  const params = new URLSearchParams({ api: '1', query: `Celes ${fullAddress(store)}` });
  const placeId = usablePlaceId(store);
  if (placeId) params.set('query_place_id', placeId);
  return `https://www.google.com/maps/search/?${params.toString()}`;
}

/** Avaliações reais no Google. Com Place ID validado, abre direto a lista. */
export function reviewsUrl(store: Store): string {
  const placeId = usablePlaceId(store);
  return placeId ? `https://search.google.com/local/reviews?placeid=${encodeURIComponent(placeId)}` : placeUrl(store);
}

/**
 * URL do mapa incorporado. Com chave da Maps Embed API usa o endpoint oficial;
 * sem chave, usa o embed público pelo endereço.
 */
export function embedUrl(store: Store, apiKey?: string): string {
  const placeId = usablePlaceId(store);
  if (apiKey) {
    const q = placeId ? `place_id:${placeId}` : fullAddress(store);
    const params = new URLSearchParams({ key: apiKey, q, language: 'pt-BR', region: 'BR' });
    return `https://www.google.com/maps/embed/v1/place?${params.toString()}`;
  }
  const params = new URLSearchParams({ q: fullAddress(store), z: '17', hl: 'pt-BR', output: 'embed' });
  return `https://maps.google.com/maps?${params.toString()}`;
}
