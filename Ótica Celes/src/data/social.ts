import type { InstagramPost } from '@/types/content';

export const social = {
  instagram: {
    handle: 'otica_celes_jales',
    url: 'https://www.instagram.com/otica_celes_jales/',
  },
  /** Encontrado no diretório eNoroeste — confirmar se a página está ativa. */
  facebook: {
    url: 'https://www.facebook.com/otica.celes/',
    verified: false,
  },
} as const;

/**
 * Publicações reais do Instagram para a seção editorial.
 * Para cada post: salve uma imagem autorizada em src/assets/images/instagram,
 * informe o arquivo, o texto alternativo e o link da publicação.
 *
 * Enquanto a lista estiver vazia, a seção mostra uma composição institucional
 * ilustrativa que leva ao perfil (sem simular publicações ou curtidas).
 */
export const instagramPosts: InstagramPost[] = [];

/** Composição usada enquanto não houver posts cadastrados. */
export const instagramFallback = [
  { image: 'colar-retrato.jpg', alt: 'Retrato em tons escuros de mulher usando colar dourado' },
  { image: 'armacoes-amarelo.jpg', alt: 'Duas armações de óculos sobre fundo amarelo' },
  { image: 'brinco-escultural.jpg', alt: 'Brinco dourado de formato orgânico em close' },
  { image: 'retrato-masculino.jpg', alt: 'Homem de camiseta clara segurando óculos em estúdio escuro' },
  { image: 'aneis-mao.jpg', alt: 'Mão com anéis dourados sobre fundo preto' },
  { image: 'oculos-sol-pb.jpg', alt: 'Óculos de sol sobre pedra em fotografia preto e branco' },
] as const;
