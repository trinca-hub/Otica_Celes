/**
 * Gera favicon.ico (32 px) e apple-touch-icon.png (180 px) a partir de public/favicon.svg.
 * Uso: node scripts/favicons.mjs
 * Quando a logomarca oficial chegar, troque public/favicon.svg por um recorte dela e rode de novo.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const svg = await readFile(new URL('../public/favicon.svg', import.meta.url));

const png32 = await sharp(svg, { density: 384 }).resize(32, 32).png().toBuffer();

// ICO com uma imagem PNG embutida (aceito por todos os navegadores atuais).
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
const entry = Buffer.alloc(16);
entry.writeUInt8(32, 0);
entry.writeUInt8(32, 1);
entry.writeUInt8(0, 2);
entry.writeUInt8(0, 3);
entry.writeUInt16LE(1, 4);
entry.writeUInt16LE(32, 6);
entry.writeUInt32LE(png32.length, 8);
entry.writeUInt32LE(6 + 16, 12);
await writeFile(new URL('../public/favicon.ico', import.meta.url), Buffer.concat([header, entry, png32]));

// Ícone do iOS: fundo cheio (o sistema arredonda os cantos).
await sharp(svg, { density: 1200 })
  .resize(180, 180)
  .flatten({ background: '#0c0c0c' })
  .png()
  .toFile(fileURLToPath(new URL('../public/apple-touch-icon.png', import.meta.url)));

console.log('favicon.ico e apple-touch-icon.png gerados em public/.');
