/**
 * Capturas para revisão visual (página inteira) em várias larguras.
 *
 *   npm run build && npm run preview      (em outro terminal)
 *   node scripts/screenshots.mjs [pasta] [url] [larguras]
 *
 * Ex.: node scripts/screenshots.mjs rodada-1 http://localhost:4321 375,1440
 * Usa o Microsoft Edge instalado (canal "msedge"); para Chrome, defina PW_CHANNEL=chrome.
 */
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const [, , folder = 'atual', baseUrl = 'http://localhost:4321', widthsArg] = process.argv;
const widths = (widthsArg ?? '320,375,390,430,768,1024,1366,1440,1920').split(',').map(Number);
const outDir = new URL(`../reports/screenshots/${folder}/`, import.meta.url);
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? 'msedge' });

for (const width of widths) {
  const mobile = width < 768;
  const context = await browser.newContext({
    viewport: { width, height: mobile ? 844 : 900 },
    deviceScaleFactor: 1,
    isMobile: mobile,
    hasTouch: mobile,
    locale: 'pt-BR',
    timezoneId: 'America/Sao_Paulo',
    // Sem rolagem suave: a captura sai com o cabeçalho no lugar certo.
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  await page.goto(baseUrl, { waitUntil: 'networkidle' });

  // Rola a página para carregar imagens preguiçosas.
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(600);

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  const file = fileURLToPath(new URL(`${width}.png`, outDir));
  const height = await page.evaluate(() => document.documentElement.scrollHeight);

  if (height <= 16000) {
    await page.screenshot({ path: file, fullPage: true });
  } else {
    // Acima de ~16 mil px o Chromium repete faixas na captura de página inteira.
    // Aqui a página é fotografada tela a tela e montada; o cabeçalho fica estático
    // (como no topo da página) e o botão flutuante sai das emendas.
    await page.evaluate(() => {
      // CSSOM (permitido pela CSP, ao contrário de atributos style).
      const header = document.querySelector('[data-header]');
      const wa = document.querySelector('[data-wa]');
      if (header instanceof HTMLElement) header.style.position = 'static';
      if (wa instanceof HTMLElement) wa.style.display = 'none';
    });
    const view = page.viewportSize()?.height ?? 900;
    const parts = [];
    for (let y = 0; y < height; y += view) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(150);
      const scrolled = await page.evaluate(() => window.scrollY);
      parts.push({ input: await page.screenshot(), top: scrolled, left: 0 });
    }
    await sharp({ create: { width, height, channels: 3, background: '#ffffff' } })
      .composite(parts)
      .png()
      .toFile(file);
  }
  console.log(`${width}px → reports/screenshots/${folder}/${width}.png${overflow > 0 ? `  ⚠ rolagem horizontal: ${overflow}px` : ''}`);
  await context.close();
}

await browser.close();
