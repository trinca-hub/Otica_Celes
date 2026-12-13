/**
 * Gera public/og-image.jpg (1200×630), a imagem que aparece ao compartilhar o link
 * no WhatsApp, Instagram, Facebook etc.
 *
 *   npm run build && npm run og
 *
 * Usa as fontes do build (dist) e a foto do topo do site. Enquanto a logomarca
 * oficial não estiver em src/assets/brand, a arte usa apenas tipografia — não
 * desenha uma "logo". Com o arquivo oficial presente, ele entra no canto superior.
 */
import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
if (!existsSync(new URL('index.html', dist))) {
  console.error('Rode "npm run build" antes de gerar a imagem.');
  process.exit(1);
}

// Fontes: reaproveita as regras @font-face geradas pelo Astro, embutindo os arquivos.
const html = await readFile(new URL('index.html', dist), 'utf8');
const faces = [...html.matchAll(/@font-face\{[^}]+\}/g)].map((m) => m[0]).filter((r) => !r.includes('local('));
const embedded = await Promise.all(
  faces.map(async (rule) => {
    const url = rule.match(/url\("([^"]+)"\)/)?.[1];
    if (!url) return rule;
    const data = await readFile(new URL(`.${url}`, dist));
    return rule.replace(url, `data:font/woff2;base64,${data.toString('base64')}`);
  }),
);
const family = (name) => html.match(new RegExp(`--font-${name}:\\s*([^;]+);`))?.[1] ?? 'serif';

const photo = await sharp(fileURLToPath(new URL('src/assets/images/hero/retrato-oculos-dourado.jpg', root)))
  .resize(540, 630, { fit: 'cover', position: 'attention' })
  .jpeg({ quality: 88 })
  .toBuffer();

const brandDir = new URL('src/assets/brand/', root);
const logoFile = existsSync(brandDir)
  ? (await readdir(brandDir)).find((f) => /^logo-negativo\.(svg|png|webp)$/.test(f)) ??
    (await readdir(brandDir)).find((f) => /^logo\.(svg|png|webp)$/.test(f))
  : undefined;
const logo = logoFile
  ? `data:${logoFile.endsWith('.svg') ? 'image/svg+xml' : `image/${logoFile.split('.').pop()}`};base64,${(await readFile(new URL(logoFile, brandDir))).toString('base64')}`
  : null;

const page = `<!doctype html><html><head><meta charset="utf-8"><style>
${embedded.join('\n')}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;display:grid;grid-template-columns:660px 540px;background:#1c1b19;color:#faf9f6;font-family:${family('sans')}}
.copy{padding:64px 56px 56px 64px;display:flex;flex-direction:column;justify-content:space-between}
.kicker{font-size:15px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:#aaa59c}
.logo{height:56px;width:auto;align-self:flex-start;margin-bottom:28px}
h1{font-family:${family('display')};font-weight:500;font-size:88px;line-height:.95;letter-spacing:-.02em}
h1 em{font-style:italic;color:#c6a15b}
.name{font-family:${family('display')};font-weight:500;font-size:30px;line-height:1.15}
.place{margin-top:10px;font-size:18px;color:#aaa59c}
.bar{width:72px;height:2px;background:#c6a15b;margin-bottom:24px}
.photo{background:url(data:image/jpeg;base64,${photo.toString('base64')}) center/cover}
</style></head><body>
<div class="copy">
  <div>${logo ? `<img class="logo" src="${logo}" alt="">` : ''}<p class="kicker">Ótica · Joias · Relógios · Perfumes</p></div>
  <h1>Aqui você<br>vale <em>ouro</em>!</h1>
  <div><div class="bar"></div><p class="name">Celes Ótica, Joias e Relógios</p><p class="place">Duas lojas na Av. Francisco Jalles · Jales – SP</p></div>
</div>
<div class="photo"></div>
</body></html>`;

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? 'msedge' });
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await tab.setContent(page, { waitUntil: 'load' });
await tab.evaluate(() => document.fonts.ready);
const png = await tab.screenshot({ type: 'png' });
await browser.close();

await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toFile(fileURLToPath(new URL('public/og-image.jpg', root)));
console.log(`public/og-image.jpg gerada${logo ? ' (com a logomarca oficial)' : ' (só tipografia — logomarca oficial ainda ausente)'}.`);
