// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';
import headers from './integrations/headers.mjs';

const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

const SITE_MODE = env.PUBLIC_SITE_MODE === 'production' ? 'production' : 'demo';
const SITE_URL = (env.PUBLIC_SITE_URL || 'http://localhost:4321').replace(/\/+$/, '');
const GA_ID = env.PUBLIC_GA_MEASUREMENT_ID || '';

const gaScriptSources = GA_ID ? ['https://www.googletagmanager.com'] : [];
const gaConnectSources = GA_ID
  ? [
      'https://*.google-analytics.com',
      'https://*.analytics.google.com',
      'https://www.googletagmanager.com',
    ]
  : [];
const gaImageSources = GA_ID
  ? ['https://*.google-analytics.com', 'https://www.googletagmanager.com']
  : [];

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
    // CSS embutido no HTML: sem requisição bloqueante na primeira pintura (~10 kB gzip).
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      filter: (page) => !/\/404\/?$/.test(page),
    }),
    headers({ mode: SITE_MODE, gaEnabled: Boolean(GA_ID) }),
  ],
  // Títulos: Cormorant Garamond (clássica, itálico elegante para "ouro").
  // Texto, navegação, botões e informações: DM Sans (alta legibilidade em telas pequenas).
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Cormorant Garamond',
      cssVariable: '--font-display',
      weights: ['500', '600'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Garamond', 'Georgia', 'serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'DM Sans',
      cssVariable: '--font-sans',
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'],
    },
  ],
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        `img-src ${["'self'", 'data:', ...gaImageSources].join(' ')}`,
        "font-src 'self'",
        `connect-src ${["'self'", ...gaConnectSources].join(' ')}`,
        'frame-src https://www.google.com https://maps.google.com',
        "base-uri 'self'",
        "form-action 'self'",
        "object-src 'none'",
        "manifest-src 'self'",
      ],
      scriptDirective: {
        resources: ["'self'", ...gaScriptSources],
      },
    },
  },
  markdown: {
    // Sem blocos de código no site; desliga o Shiki (incompatível com CSP).
    syntaxHighlight: false,
  },
  image: {
    responsiveStyles: false,
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
});
