import { describe, expect, it } from 'vitest';
import { contentReport, type GuardInput } from '@/utils/content-guard';
import { products } from '@/data/products';
import { stores } from '@/data/stores';
import { company } from '@/data/company';
import { whatsappChannels } from '@/data/contacts';
import { departments } from '@/data/departments';
import { serviceGroups } from '@/data/services';
import { faq } from '@/data/faq';
import { instagramPosts } from '@/data/social';

const current: GuardInput = {
  siteUrl: 'http://localhost:4321',
  hasLogo: false,
  products,
  stores,
  channels: Object.values(whatsappChannels),
  departments,
  serviceGroups,
  faq,
  company,
  instagramPostCount: instagramPosts.length,
};

const ready: GuardInput = {
  siteUrl: 'https://www.exemplo.com.br',
  hasLogo: true,
  products: [{ id: 'p1', name: 'Peça real', illustrative: false }],
  stores: stores.map((s) => ({
    ...s,
    verified: { address: true, postalCode: true, phone: true, hours: true, placeId: true },
  })),
  channels: [{ label: 'Ótica', verified: true }],
  departments: [{ title: 'Ótica', categoriesVerified: true }],
  serviceGroups: [{ title: 'Ótica', items: [{ name: 'Ajustes', description: '', status: 'confirmado' }] }],
  faq: [{ question: 'Onde?', status: 'confirmado' }],
  company: { registeredSince: { year: 1999, verified: true }, reopening: { verified: true }, legal: { verified: true } },
  instagramPostCount: 6,
};

describe('trava de publicação', () => {
  it('bloqueia a prévia atual (conteúdo ilustrativo e não confirmado)', () => {
    const { errors } = contentReport(current);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors.some((e) => e.includes('PUBLIC_SITE_URL'))).toBe(true);
    expect(errors.some((e) => e.includes('Logomarca'))).toBe(true);
    expect(errors.filter((e) => e.includes('Produto demonstrativo'))).toHaveLength(products.length);
    expect(errors.some((e) => e.includes('WhatsApp'))).toBe(true);
  });

  it('libera quando tudo foi confirmado', () => {
    expect(contentReport(ready)).toEqual({ errors: [], warnings: [] });
  });

  it('exige https e domínio de verdade', () => {
    expect(contentReport({ ...ready, siteUrl: 'http://www.exemplo.com.br' }).errors).toHaveLength(1);
    expect(contentReport({ ...ready, siteUrl: 'https://localhost' }).errors).toHaveLength(1);
  });

  it('itens que somem sozinhos em produção geram só avisos', () => {
    const report = contentReport({
      ...ready,
      serviceGroups: [{ title: 'Ótica', items: [{ name: 'X', description: '', status: 'pendente' }] }],
      faq: [{ question: 'Y', status: 'pendente' }],
      instagramPostCount: 0,
    });
    expect(report.errors).toEqual([]);
    expect(report.warnings).toHaveLength(3);
  });

  it('avisa (sem bloquear) quando Quem somos ainda usa fotos ilustrativas', () => {
    const report = contentReport({ ...ready, illustrativeAboutPhotos: 2 });
    expect(report.errors).toEqual([]);
    expect(report.warnings).toEqual([expect.stringContaining('Quem somos: 2 imagem(ns) ilustrativa(s)')]);
  });

  it('Place ID não validado gera aviso que cita o link de avaliações oculto', () => {
    const report = contentReport({ ...ready, stores: ready.stores.map((s) => ({ ...s, verified: { ...s.verified, placeId: false } })) });
    expect(report.errors).toEqual([]);
    expect(report.warnings.every((w) => w.includes('avaliações no Google fica oculto'))).toBe(true);
  });
});
