import { describe, expect, it } from 'vitest';
import { formatPrice, PRICE_ON_REQUEST } from '@/utils/price';
import { categoriesOf, countByDepartment, filterProducts } from '@/utils/products';
import { products } from '@/data/products';
import { departments } from '@/data/departments';
import { hasImage } from '@/utils/images';
import { formatPhone, telHref, fullAddress } from '@/utils/format';
import { stores } from '@/data/stores';

describe('preços', () => {
  it('sem preço, mostra "Consulte o valor"', () => {
    expect(formatPrice()).toBe(PRICE_ON_REQUEST);
    expect(formatPrice(0)).toBe(PRICE_ON_REQUEST);
    expect(formatPrice(Number.NaN)).toBe(PRICE_ON_REQUEST);
  });
  it('formata em reais', () => {
    expect(formatPrice(1299.9)).toBe('R$ 1.299,90');
  });
  it('nenhum produto demonstrativo traz preço inventado', () => {
    for (const p of products.filter((p) => p.illustrative)) expect(p.price).toBeUndefined();
  });
});

describe('vitrine', () => {
  it('filtra por departamento e categoria mantendo a ordem', () => {
    const joias = filterProducts(products, { department: 'joias' });
    expect(joias.length).toBeGreaterThan(0);
    expect(joias.every((p) => p.department === 'joias')).toBe(true);
    const cat = joias[0]!.category;
    expect(filterProducts(products, { department: 'joias', category: cat }).every((p) => p.category === cat)).toBe(true);
    expect(filterProducts(products, { department: 'todos' })).toHaveLength(products.length);
  });

  it('conta peças por departamento', () => {
    const counts = countByDepartment(products);
    expect(counts.todos).toBe(products.length);
    expect(counts.otica + counts.joias + counts.relogios + counts.perfumes).toBe(products.length);
  });

  it('lista categorias sem repetição', () => {
    const cats = categoriesOf(products, 'otica');
    expect(new Set(cats).size).toBe(cats.length);
  });

  it('ids e referências são únicos, e toda foto existe', () => {
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length);
    const refs = products.map((p) => p.reference).filter(Boolean);
    expect(new Set(refs).size).toBe(refs.length);
    for (const p of products) expect(hasImage(`products/${p.image}`), p.image).toBe(true);
    for (const d of departments) expect(hasImage(`departments/${d.image}`), d.image).toBe(true);
  });

  it('todo produto tem texto alternativo descritivo', () => {
    for (const p of products) expect(p.imageAlt.length, p.id).toBeGreaterThan(15);
  });
});

describe('contatos e endereços', () => {
  it('formata telefones fixo e celular', () => {
    expect(formatPhone('551736243333')).toBe('(17) 3624-3333');
    expect(formatPhone('5517996022120')).toBe('(17) 99602-2120');
    expect(telHref('551736243333')).toBe('tel:+551736243333');
  });
  it('endereço completo das lojas', () => {
    expect(fullAddress(stores[0]!)).toBe('Avenida Francisco Jalles, 2368 - Centro, Jales - SP, Brasil');
  });
});
