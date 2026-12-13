// @ts-check
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

/**
 * Gera `dist/_headers` (formato aceito por Cloudflare Pages e Netlify) com
 * cabeçalhos de segurança, cache e — no modo demo — X-Robots-Tag: noindex.
 *
 * A CSP de scripts/estilos é emitida pelo próprio Astro como <meta> com hashes
 * (security.csp em astro.config.mjs). Aqui ficam apenas as diretivas que só
 * funcionam via cabeçalho HTTP (frame-ancestors).
 *
 * @param {{ mode: 'demo' | 'production', gaEnabled: boolean }} options
 * @returns {import('astro').AstroIntegration}
 */
export default function headers({ mode }) {
  return {
    name: 'celes:headers',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const outDir = fileURLToPath(dir);
        const global = [
          'X-Content-Type-Options: nosniff',
          'Referrer-Policy: strict-origin-when-cross-origin',
          'Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()',
          'X-Frame-Options: DENY',
          "Content-Security-Policy: frame-ancestors 'none'; upgrade-insecure-requests",
          'Strict-Transport-Security: max-age=31536000',
          'Cross-Origin-Opener-Policy: same-origin',
        ];
        if (mode !== 'production') {
          global.push('X-Robots-Tag: noindex, nofollow');
        }

        const content = [
          '/*',
          ...global.map((line) => `  ${line}`),
          '',
          '/_astro/*',
          '  Cache-Control: public, max-age=31536000, immutable',
          '',
          '/favicon.ico',
          '  Cache-Control: public, max-age=86400',
          '',
        ].join('\n');

        await writeFile(join(outDir, '_headers'), content, 'utf8');
        logger.info(`_headers gerado (modo ${mode}).`);
      },
    },
  };
}
