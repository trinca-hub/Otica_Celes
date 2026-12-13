// @ts-check
/**
 * Prepara as fotografias demonstrativas:
 *   1. baixa o original do Pexels (cache em .cache/photos, fora do Git);
 *   2. aplica recorte e desfoque de marcas indicados no manifesto;
 *   3. aplica a gradação de cor da direção de arte (quente, levemente
 *      dessaturada) para que fotos de autores diferentes pareçam uma campanha;
 *   4. grava a imagem-mestre em src/assets/images/<grupo>/<nome>.jpg.
 *
 * O Astro gera AVIF/WebP e os tamanhos responsivos a partir dessas mestres
 * durante o build. Uso: `node scripts/prepare-images.mjs [--force]`.
 *
 * Fotos reais da Celes NÃO passam por aqui: basta colocá-las diretamente em
 * src/assets/images (ver README).
 */
import { mkdir, writeFile, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { photos } from './photo-manifest.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const cacheDir = join(root, '.cache', 'photos');
const outDir = join(root, 'src', 'assets', 'images');
const force = process.argv.includes('--force');

/** @param {string} path */
const exists = (path) => access(path).then(() => true, () => false);

/** @param {number} id */
async function download(id) {
  const file = join(cacheDir, `px-${id}.jpg`);
  if (await exists(file)) return file;
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=3000&q=90`;
  const res = await fetch(url);
  const type = res.headers.get('content-type') ?? '';
  if (!res.ok || !type.startsWith('image/')) {
    throw new Error(`Falha ao baixar a foto ${id}: HTTP ${res.status} (${type})`);
  }
  await writeFile(file, Buffer.from(await res.arrayBuffer()));
  return file;
}

/**
 * Gradação da direção de arte: tons levemente aquecidos e saturação contida.
 * @param {import('sharp').Sharp} image
 */
const grade = (image) =>
  image
    .modulate({ saturation: 0.92 })
    .linear([1.025, 1.0, 0.955], [2, 0, -3]);

async function main() {
  await mkdir(cacheDir, { recursive: true });

  for (const photo of photos) {
    const target = join(outDir, `${photo.out}.jpg`);
    if (!force && (await exists(target))) continue;

    const source = await download(photo.id);
    let buffer = await sharp(source).rotate().toBuffer();

    if (photo.crop) {
      buffer = await sharp(buffer).extract(photo.crop).toBuffer();
    }

    if (photo.redact?.length) {
      const composites = [];
      for (const { clone, ...box } of photo.redact) {
        if (clone) {
          // Copia a textura vizinha e funde com máscara de bordas suaves.
          const feather = 10;
          const w = box.width + feather * 4;
          const h = box.height + feather * 4;
          const source = { left: box.left + clone.dx - feather * 2, top: box.top + clone.dy - feather * 2, width: w, height: h };
          const mask = await sharp(
            Buffer.from(
              `<svg width="${w}" height="${h}"><rect x="${feather * 2}" y="${feather * 2}" width="${box.width}" height="${box.height}" fill="#fff"/></svg>`,
            ),
          )
            .blur(feather)
            .extractChannel(0)
            .toBuffer();
          const patch = await sharp(buffer).extract(source).removeAlpha().joinChannel(mask).png().toBuffer();
          composites.push({ input: patch, left: box.left - feather * 2, top: box.top - feather * 2 });
        } else {
          const patch = await sharp(buffer).extract(box).blur(28).toBuffer();
          composites.push({ input: patch, left: box.left, top: box.top });
        }
      }
      buffer = await sharp(buffer).composite(composites).toBuffer();
    }

    const max = photo.max ?? 1800;
    await mkdir(dirname(target), { recursive: true });
    await grade(sharp(buffer))
      .resize({ width: max, height: max, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 86, mozjpeg: true, chromaSubsampling: '4:4:4' })
      .toFile(target);
    console.log(`✓ ${photo.out}`);
  }

  const lines = [
    '# Créditos das fotografias demonstrativas',
    '',
    'Gerado por `scripts/prepare-images.mjs` a partir de `scripts/photo-manifest.mjs`.',
    '',
    'Todas as imagens abaixo vêm do [Pexels](https://www.pexels.com/license/) — licença gratuita',
    'para uso comercial, sem exigência de atribuição — e receberam recorte, gradação de cor e,',
    'quando indicado, desfoque de marcas de terceiros.',
    '',
    '**São imagens ilustrativas.** Não retratam produtos, lojas, clientes ou funcionários da Celes',
    'e devem ser substituídas por fotografias próprias antes da publicação oficial.',
    '',
    '| Arquivo | Autor (Pexels) | Origem |',
    '| --- | --- | --- |',
    ...photos.map((p) => `| \`${p.out}.jpg\` | ${p.author} | [${p.id}](${p.page}) |`),
    '',
  ];
  await writeFile(join(outDir, 'CREDITS.md'), lines.join('\n'), 'utf8');
  console.log('✓ CREDITS.md');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
