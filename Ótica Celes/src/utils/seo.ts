import { company } from '@/data/company';
import { social } from '@/data/social';
import { stores } from '@/data/stores';
import { openingHoursSpecification } from './hours';
import { placeUrl } from './maps';
import { formatPhone } from './format';

export const seoDefaults = {
  title: 'Celes Ótica, Joias e Relógios | Ótica em Jales – SP',
  description:
    'Conheça a Celes Ótica, Joias e Relógios em Jales-SP. Explore nossos produtos, encontre nossas duas lojas e fale com nossa equipe pelo WhatsApp.',
  ogImage: '/og-image.jpg',
  ogImageAlt: 'Celes Ótica, Joias e Relógios — Jales, SP. Aqui você vale ouro!',
} as const;

/** URL absoluta a partir de um caminho do site. */
export const absoluteUrl = (siteUrl: string, path = '/'): string => new URL(path, `${siteUrl}/`).toString();

interface StructuredDataOptions {
  siteUrl: string;
  /** URL absoluta da logomarca oficial (omitida enquanto não houver arquivo oficial). */
  logoUrl?: string;
  imageUrl: string;
}

/**
 * JSON-LD (Schema.org) da organização, do site e das duas lojas.
 * Só inclui o que aparece na página. Sem avaliações, preços ou ofertas.
 * Coordenadas e razão social entram apenas quando validadas.
 */
export function buildStructuredData({ siteUrl, logoUrl, imageUrl }: StructuredDataOptions) {
  const home = absoluteUrl(siteUrl, '/');
  const orgId = `${home}#organizacao`;
  const sameAs = [social.instagram.url, ...(social.facebook.verified ? [social.facebook.url] : [])];

  const organization = {
    '@type': 'Organization',
    '@id': orgId,
    name: company.name,
    alternateName: ['Ótica Celes', 'Celes Jales'],
    url: home,
    slogan: company.slogan,
    ...(logoUrl ? { logo: { '@type': 'ImageObject', url: logoUrl } } : {}),
    image: imageUrl,
    sameAs,
    ...(company.legal.verified ? { legalName: company.legal.name, taxID: company.legal.cnpj } : {}),
    ...(company.registeredSince.verified ? { foundingDate: String(company.registeredSince.year) } : {}),
  };

  const website = {
    '@type': 'WebSite',
    '@id': `${home}#site`,
    url: home,
    name: company.name,
    inLanguage: 'pt-BR',
    publisher: { '@id': orgId },
  };

  const storeNodes = stores.map((store) => ({
    '@type': 'Store',
    '@id': `${home}#${store.id}`,
    name: `${company.name} — ${store.shortName}`,
    url: `${home}#lojas`,
    image: imageUrl,
    ...(logoUrl ? { logo: logoUrl } : {}),
    telephone: `+55 ${formatPhone(store.phone).replace(/[()]/g, '')}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${store.street}, ${store.number}`,
      addressLocality: store.city,
      addressRegion: store.state,
      ...(store.postalCode ? { postalCode: store.postalCode } : {}),
      addressCountry: 'BR',
    },
    ...(store.geo ? { geo: { '@type': 'GeoCoordinates', latitude: store.geo.latitude, longitude: store.geo.longitude } } : {}),
    openingHoursSpecification: openingHoursSpecification(store.hours),
    hasMap: placeUrl(store),
    parentOrganization: { '@id': orgId },
    sameAs,
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [organization, website, ...storeNodes],
  };
}
