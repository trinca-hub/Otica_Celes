import { describe, expect, it } from 'vitest';
import { absoluteUrl, buildStructuredData, seoDefaults } from '@/utils/seo';

const data = buildStructuredData({ siteUrl: 'https://www.exemplo.com.br', imageUrl: 'https://www.exemplo.com.br/og-image.jpg' });
const graph = data['@graph'] as Record<string, unknown>[];
const byType = (t: string) => graph.filter((n) => n['@type'] === t);

describe('SEO', () => {
  it('título e descrição dentro dos limites usuais', () => {
    expect(seoDefaults.title.length).toBeLessThanOrEqual(60);
    expect(seoDefaults.description.length).toBeLessThanOrEqual(160);
  });

  it('URLs absolutas', () => {
    expect(absoluteUrl('https://www.exemplo.com.br', '/privacidade/')).toBe('https://www.exemplo.com.br/privacidade/');
    expect(absoluteUrl('https://www.exemplo.com.br')).toBe('https://www.exemplo.com.br/');
  });

  it('JSON-LD com organização, site e duas lojas de @id distintos', () => {
    expect(byType('Organization')).toHaveLength(1);
    expect(byType('WebSite')).toHaveLength(1);
    const lojas = byType('Store');
    expect(lojas).toHaveLength(2);
    expect(new Set(lojas.map((l) => l['@id'])).size).toBe(2);
    for (const loja of lojas) {
      expect(loja.parentOrganization).toEqual({ '@id': 'https://www.exemplo.com.br/#organizacao' });
      expect(loja.address).toMatchObject({ addressLocality: 'Jales', addressRegion: 'SP', addressCountry: 'BR' });
      expect(String(loja.telephone)).toMatch(/^\+55 17 /);
    }
  });

  it('não declara avaliações, ofertas nem dados ainda não confirmados', () => {
    const json = JSON.stringify(data);
    for (const forbidden of ['aggregateRating', 'review', 'Offer', 'priceRange', 'taxID', 'legalName', 'geo']) {
      expect(json).not.toContain(`"${forbidden}"`);
    }
  });
});
