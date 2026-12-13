/**
 * Configuração do ambiente. Valores vêm de variáveis PUBLIC_* (arquivo .env ou
 * painel da hospedagem). Veja .env.example e o README.
 */

export type SiteMode = 'demo' | 'production';

const env = import.meta.env;

export const SITE_MODE: SiteMode = env.PUBLIC_SITE_MODE === 'production' ? 'production' : 'demo';

/** true somente no site oficial, depois da validação do conteúdo. */
export const IS_PRODUCTION = SITE_MODE === 'production';

/** Prévia de apresentação: noindex + identificação de conteúdo ilustrativo. */
export const IS_DEMO = !IS_PRODUCTION;

export const SITE_URL = String(env.PUBLIC_SITE_URL || 'http://localhost:4321').replace(/\/+$/, '');

/** ID de métricas do Google Analytics 4 (G-XXXXXXX). Vazio = sem rastreamento. */
export const GA_MEASUREMENT_ID = String(env.PUBLIC_GA_MEASUREMENT_ID || '').trim();

/** Chave opcional da Maps Embed API. Vazio = mapa incorporado pelo endereço. */
export const GOOGLE_MAPS_EMBED_KEY = String(env.PUBLIC_GOOGLE_MAPS_EMBED_KEY || '').trim();

export const LOCALE = 'pt-BR';
export const TIMEZONE = 'America/Sao_Paulo';

/** Quantidade de peças exibidas inicialmente na vitrine ("Todos"). 8 = fileiras completas em 2 e 4 colunas. */
export const SHOWCASE_INITIAL_COUNT = 8;
