import type { Department, Product, Store, WhatsAppChannel, ServiceGroup, FaqItem } from '@/types/content';

/**
 * Trava de publicação.
 *
 * Com PUBLIC_SITE_MODE=production, o build roda esta verificação e FALHA se
 * ainda houver conteúdo demonstrativo ou não confirmado que apareceria no site.
 * Itens que ficam ocultos automaticamente em produção (serviços e perguntas
 * pendentes, Place ID não validado etc.) geram apenas avisos.
 */

export interface GuardInput {
  siteUrl: string;
  hasLogo: boolean;
  products: Pick<Product, 'id' | 'name' | 'illustrative'>[];
  stores: Pick<Store, 'shortName' | 'postalCode' | 'placeId' | 'verified'>[];
  channels: Pick<WhatsAppChannel, 'label' | 'verified'>[];
  departments: Pick<Department, 'title' | 'categoriesVerified'>[];
  serviceGroups: Pick<ServiceGroup, 'title' | 'items'>[];
  faq: Pick<FaqItem, 'question' | 'status'>[];
  company: {
    registeredSince: { year: number; verified: boolean };
    reopening: { verified: boolean };
    legal: { verified: boolean };
  };
  instagramPostCount: number;
  /** Fotos ilustrativas (banco de imagens) na seção Quem somos. */
  illustrativeAboutPhotos?: number;
}

export interface GuardReport {
  errors: string[];
  warnings: string[];
}

export function contentReport(input: GuardInput): GuardReport {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!/^https:\/\/[^/]+\.[^/]+/.test(input.siteUrl)) {
    errors.push(`PUBLIC_SITE_URL deve ser o domínio oficial com https:// (atual: "${input.siteUrl}").`);
  }
  if (!input.hasLogo) {
    errors.push('Logomarca oficial ausente: salve o arquivo em src/assets/brand/logo.svg (ou .png). O site está usando a assinatura provisória.');
  }

  for (const p of input.products) {
    if (p.illustrative) errors.push(`Produto demonstrativo na vitrine: "${p.name}" (${p.id}). Substitua por um produto real ou remova.`);
  }

  for (const s of input.stores) {
    if (!s.verified.address) errors.push(`${s.shortName}: endereço não confirmado.`);
    if (!s.verified.phone) errors.push(`${s.shortName}: telefone não confirmado.`);
    if (!s.verified.hours) errors.push(`${s.shortName}: horário de funcionamento não confirmado.`);
    if (s.postalCode && !s.verified.postalCode) errors.push(`${s.shortName}: CEP ${s.postalCode} não confirmado (confirme ou remova o campo).`);
    if (s.placeId && !s.verified.placeId) warnings.push(`${s.shortName}: Place ID não validado — mapas e rotas usam o endereço; o link de avaliações no Google fica oculto.`);
  }

  for (const c of input.channels) {
    if (!c.verified) errors.push(`WhatsApp "${c.label}": número não confirmado.`);
  }

  for (const d of input.departments) {
    if (!d.categoriesVerified) errors.push(`Departamento ${d.title}: subcategorias não confirmadas.`);
  }

  if (!input.company.registeredSince.verified) {
    errors.push(`"Quem somos" cita ${input.company.registeredSince.year} como ano de registro — confirme ou ajuste o texto em src/data/company.ts.`);
  }
  if (!input.company.reopening.verified) warnings.push('Data da reinauguração não confirmada — fica fora da linha do tempo.');
  if (!input.company.legal.verified) warnings.push('Razão social/CNPJ não confirmados — ficam fora dos dados estruturados.');

  const pendingServices = input.serviceGroups.flatMap((g) => g.items.filter((i) => i.status !== 'confirmado'));
  if (pendingServices.length) warnings.push(`${pendingServices.length} serviço(s) pendente(s) ficarão ocultos.`);

  const pendingFaq = input.faq.filter((f) => f.status !== 'confirmado');
  if (pendingFaq.length) warnings.push(`${pendingFaq.length} pergunta(s) frequente(s) pendente(s) ficarão ocultas.`);

  if (input.instagramPostCount === 0) {
    warnings.push('Instagram sem publicações reais cadastradas — a seção usa imagens de banco que levam ao perfil.');
  }

  if (input.illustrativeAboutPhotos) {
    warnings.push(`Quem somos: ${input.illustrativeAboutPhotos} imagem(ns) ilustrativa(s), exibidas com a legenda "Imagens ilustrativas". Troque por fotos da Celes em aboutCopy.photos (src/data/company.ts).`);
  }

  return { errors, warnings };
}

export function formatReport(report: GuardReport): string {
  const lines = ['', '━━ Celes · verificação de conteúdo para produção ━━'];
  if (report.errors.length) {
    lines.push('', `✖ ${report.errors.length} pendência(s) impedem a publicação:`, ...report.errors.map((e) => `  • ${e}`));
  }
  if (report.warnings.length) {
    lines.push('', `! Avisos (${report.warnings.length}):`, ...report.warnings.map((w) => `  • ${w}`));
  }
  lines.push('', 'Detalhes em CONTENT_VALIDATION.md.', '');
  return lines.join('\n');
}
