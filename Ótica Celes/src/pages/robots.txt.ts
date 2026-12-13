import type { APIRoute } from 'astro';
import { IS_PRODUCTION, SITE_URL } from '@/config/site';

/**
 * robots.txt conforme o modo.
 * Na prévia o rastreamento NÃO é bloqueado aqui de propósito: as páginas levam
 * "noindex" (meta + cabeçalho X-Robots-Tag), e o robô precisa conseguir lê-las
 * para respeitar a instrução. O sitemap só é anunciado em produção.
 */
export const GET: APIRoute = () => {
  const lines = ['User-agent: *', 'Allow: /'];
  if (IS_PRODUCTION) lines.push('', `Sitemap: ${SITE_URL}/sitemap-index.xml`);
  return new Response(`${lines.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
