import type { ImageMetadata } from 'astro';

/**
 * Resolve imagens de src/assets/images pelo caminho relativo
 * (ex.: "products/aliancas-classicas.jpg"). Assim os arquivos de dados
 * referenciam fotos por nome, e o Astro continua otimizando cada uma
 * (AVIF/WebP, tamanhos responsivos, largura/altura fixas).
 *
 * Se o arquivo não existir, o build falha com uma mensagem clara.
 */
const images = import.meta.glob<{ default: ImageMetadata }>('/src/assets/images/**/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
});

export function resolveImage(path: string): ImageMetadata {
  const entry = images[`/src/assets/images/${path}`];
  if (!entry) {
    throw new Error(`Imagem não encontrada: src/assets/images/${path}. Confira o nome do arquivo em src/data.`);
  }
  return entry.default;
}

export const hasImage = (path: string): boolean => `/src/assets/images/${path}` in images;
