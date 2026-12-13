import { describe, expect, it } from 'vitest';
import { directionsUrl, embedUrl, placeUrl, reviewsUrl } from '@/utils/maps';
import { stores } from '@/data/stores';
import type { Store } from '@/types/content';

const [loja01, loja02] = stores as [Store, Store];
const verified: Store = { ...loja01, verified: { ...loja01.verified, placeId: true } };

describe('Google Maps', () => {
  it('rota pelo endereço completo enquanto o Place ID não foi validado', () => {
    const url = new URL(directionsUrl(loja01));
    expect(url.origin + url.pathname).toBe('https://www.google.com/maps/dir/');
    expect(url.searchParams.get('api')).toBe('1');
    expect(url.searchParams.get('destination')).toBe('Avenida Francisco Jalles, 2368 - Centro, Jales - SP, Brasil');
    expect(url.searchParams.has('destination_place_id')).toBe(false);
  });

  it('inclui o CEP quando cadastrado', () => {
    expect(new URL(directionsUrl(loja02)).searchParams.get('destination')).toContain('15700-022');
  });

  it('usa o Place ID somente depois de validado', () => {
    const url = new URL(directionsUrl(verified));
    expect(url.searchParams.get('destination_place_id')).toBe(loja01.placeId);
    expect(reviewsUrl(verified)).toBe(`https://search.google.com/local/reviews?placeid=${loja01.placeId}`);
    expect(reviewsUrl(loja01)).toBe(placeUrl(loja01));
  });

  it('mapa incorporado sem chave usa o embed público pelo endereço', () => {
    const url = new URL(embedUrl(loja01));
    expect(url.hostname).toBe('maps.google.com');
    expect(url.searchParams.get('output')).toBe('embed');
    expect(url.searchParams.get('q')).toContain('2368');
  });

  it('com chave, usa a Maps Embed API oficial', () => {
    const url = new URL(embedUrl(verified, 'CHAVE'));
    expect(url.pathname).toBe('/maps/embed/v1/place');
    expect(url.searchParams.get('key')).toBe('CHAVE');
    expect(url.searchParams.get('q')).toBe(`place_id:${loja01.placeId}`);
  });

  it('as duas lojas geram destinos diferentes', () => {
    expect(directionsUrl(loja01)).not.toBe(directionsUrl(loja02));
    expect(embedUrl(loja01)).not.toBe(embedUrl(loja02));
  });
});
