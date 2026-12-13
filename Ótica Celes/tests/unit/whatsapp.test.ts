import { describe, expect, it } from 'vitest';
import { whatsappUrl, productWhatsAppUrl, channelForDepartment, whatsappUrlForDepartment } from '@/utils/whatsapp';
import { whatsappChannels, whatsappMessages } from '@/data/contacts';
import { products } from '@/data/products';

const decodeText = (url: string) => decodeURIComponent(new URL(url).searchParams.get('text') ?? '');

describe('WhatsApp', () => {
  it('usa o formato oficial wa.me com o número só em dígitos', () => {
    expect(whatsappUrl('otica')).toBe('https://wa.me/5517996022120');
    expect(whatsappUrl('joalheria')).toBe('https://wa.me/5517996618711');
  });

  it('nunca reproduz o link malformado do Linktree (zero extra após o 55)', () => {
    for (const c of Object.values(whatsappChannels)) {
      expect(c.number).toMatch(/^55\d{2}9\d{8}$/);
      expect(c.number.startsWith('550')).toBe(false);
    }
  });

  it('direciona cada departamento ao canal correto', () => {
    expect(channelForDepartment('otica')).toBe('otica');
    expect(channelForDepartment('joias')).toBe('joalheria');
    expect(channelForDepartment('relogios')).toBe('joalheria');
    expect(channelForDepartment('perfumes')).toBe('joalheria');
    expect(whatsappUrlForDepartment('relogios')).toContain('wa.me/5517996618711');
  });

  it('codifica a mensagem (acentos, quebras de linha, dois-pontos)', () => {
    const url = whatsappUrl('otica', 'Olá! Ótica: teste\nlinha 2 & mais');
    expect(url).toContain('?text=Ol%C3%A1!%20%C3%93tica%3A%20teste%0Alinha%202%20%26%20mais');
    expect(decodeText(url)).toBe('Olá! Ótica: teste\nlinha 2 & mais');
  });

  it('monta a consulta de produto com o texto do briefing, nome e referência', () => {
    const url = productWhatsAppUrl({ name: 'Relógio clássico', reference: 'R-10', department: 'relogios' });
    expect(url.startsWith('https://wa.me/5517996618711?text=')).toBe(true);
    expect(decodeText(url)).toBe(
      'Olá! Encontrei este produto no site da Celes e gostaria de consultar o valor e a disponibilidade.\n\nProduto: Relógio clássico\nReferência: R-10',
    );
  });

  it('omite a linha de referência quando o produto não tem código', () => {
    expect(whatsappMessages.product('Anel')).not.toContain('Referência');
  });

  it('gera links válidos para todos os produtos da vitrine', () => {
    for (const p of products) {
      const url = productWhatsAppUrl(p);
      const expected = p.department === 'otica' ? '5517996022120' : '5517996618711';
      expect(url).toContain(`wa.me/${expected}?text=`);
      expect(decodeText(url)).toContain(`Produto: ${p.name}`);
    }
  });
});
