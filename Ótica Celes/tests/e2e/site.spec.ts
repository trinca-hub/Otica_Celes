import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const OTICA = '5517996022120';
const JOALHERIA = '5517996618711';

/** Falha o teste se aparecer erro de console ou de página. */
function watchConsole(page: Page) {
  const errors: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  page.on('pageerror', (e) => errors.push(e.message));
  return errors;
}

const isDesktop = (page: Page) => (page.viewportSize()?.width ?? 0) >= 1024;

test.describe('página principal', () => {
  test('carrega sem erros de console, com metadados e dados estruturados', async ({ page }) => {
    const errors = watchConsole(page);
    await page.goto('/');
    await expect(page).toHaveTitle('Celes Ótica, Joias e Relógios | Ótica em Jales – SP');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Jales-SP/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/$/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og-image\.jpg$/);
    // Prévia: nunca indexável
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
    await expect(page.locator('meta[http-equiv="content-security-policy"]')).toHaveCount(1);

    const jsonLd = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}');
    const types = (jsonLd['@graph'] as { '@type': string }[]).map((n) => n['@type']);
    expect(types).toEqual(['Organization', 'WebSite', 'Store', 'Store']);

    await page.waitForLoadState('networkidle');
    expect(errors).toEqual([]);
  });

  test('não tem rolagem horizontal em nenhuma largura', async ({ page }) => {
    await page.goto('/');
    for (const width of [320, 375, 390, 430, 768, 1024, 1366, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      // clientWidth (e não innerWidth): no celular emulado o innerWidth cresce junto com o conteúdo e esconderia o transbordo.
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `largura ${width}px`).toBeLessThanOrEqual(0);
    }
  });

  test('todas as seções da navegação existem e cada uma tem um H2', async ({ page }) => {
    await page.goto('/');
    for (const id of ['inicio', 'departamentos', 'produtos', 'servicos', 'sobre', 'lojas', 'perguntas-frequentes', 'contato']) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
    expect(await page.locator('main section h2').count()).toBeGreaterThanOrEqual(8);
  });

  test('âncora leva à seção sem ficar escondida sob o cabeçalho', async ({ page }) => {
    await page.goto('/');
    if (isDesktop(page)) {
      await page.locator('.site-nav a[href="#lojas"]').click();
    } else {
      await page.locator('[data-menu-open]').click();
      await expect(page.locator('#mobile-menu')).toBeVisible();
      await page.locator('#mobile-menu a[href="#lojas"]').click();
      await expect(page.locator('#mobile-menu')).toBeHidden();
    }
    await expect(page).toHaveURL(/#lojas$/);
    await expect(async () => {
      const headerBottom = await page.locator('[data-header]').evaluate((el) => el.getBoundingClientRect().bottom);
      const title = await page.locator('#lojas-title').evaluate((el) => el.getBoundingClientRect().top);
      expect(title).toBeGreaterThanOrEqual(headerBottom);
      expect(title).toBeLessThan(400);
    }).toPass();
  });

  test('menu mobile abre, fecha com Esc e devolve o foco', async ({ page }) => {
    test.skip(isDesktop(page), 'menu só existe no mobile');
    await page.goto('/');
    const button = page.locator('[data-menu-open]');
    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(page.locator('#mobile-menu')).toBeHidden();
    await expect(button).toBeFocused();
  });
});

test.describe('mostruário', () => {
  test('filtra por departamento e subcategoria, com contagem anunciada', async ({ page }) => {
    await page.goto('/#produtos');
    const visible = page.locator('[data-product]:visible');
    await page.locator('[data-filter="joias"]').click();
    await expect(page.locator('[data-filter="joias"]')).toHaveAttribute('aria-pressed', 'true');
    const count = await visible.count();
    expect(count).toBeGreaterThan(0);
    for (const dept of await visible.evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.department))) {
      expect(dept).toBe('joias');
    }
    await expect(page.locator('[data-showcase-status]')).toContainText(`${count} peça`);

    const chip = page.locator('[data-subfilters="joias"] [data-category]').nth(1);
    const category = await chip.getAttribute('data-category');
    await chip.click();
    for (const c of await visible.evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.category))) {
      expect(c).toBe(category);
    }
  });

  test('cartão de departamento ativa o filtro do mostruário', async ({ page }) => {
    await page.goto('/');
    await page.locator('#departamentos a[data-filter-link="relogios"]').click();
    await expect(page).toHaveURL(/#produtos$/);
    await expect(page.locator('[data-filter="relogios"]')).toHaveAttribute('aria-pressed', 'true');
    const depts = await page.locator('[data-product]:visible').evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.department));
    expect(depts.length).toBeGreaterThan(0);
    expect(new Set(depts)).toEqual(new Set(['relogios']));
  });

  test('?departamento= no endereço abre o mostruário já filtrado', async ({ page }) => {
    await page.goto('/?departamento=perfumes#produtos');
    await expect(page.locator('[data-filter="perfumes"]')).toHaveAttribute('aria-pressed', 'true');
    const depts = await page.locator('[data-product]:visible').evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.department));
    expect(depts.length).toBeGreaterThan(0);
    expect(new Set(depts)).toEqual(new Set(['perfumes']));
  });

  test('departamentos do rodapé das páginas internas levam ao filtro', async ({ page }) => {
    await page.goto('/privacidade/');
    await page.locator('footer a[data-filter-link="joias"]').click();
    await expect(page).toHaveURL(/\/\?departamento=joias#produtos$/);
    await expect(page.locator('[data-filter="joias"]')).toHaveAttribute('aria-pressed', 'true');
  });

  test('"Ver mais" revela as peças restantes', async ({ page }) => {
    await page.goto('/#produtos');
    const extra = page.locator('[data-product][data-extra]');
    const total = await extra.count();
    test.skip(total === 0, 'sem peças extras');
    await expect(extra.first()).toBeHidden();
    await page.locator('[data-showcase-more]').click();
    await expect(extra.first()).toBeVisible();
    await expect(page.locator('[data-showcase-more]')).toBeHidden();
  });

  test('link "Consultar" usa o WhatsApp do departamento e a mensagem do briefing', async ({ page }) => {
    await page.goto('/');
    const oticaLink = page.locator('[data-product][data-department="otica"] a.product__wa').first();
    const joiaLink = page.locator('[data-product][data-department="joias"] a.product__wa').first();
    const otica = new URL((await oticaLink.getAttribute('href'))!);
    const joia = new URL((await joiaLink.getAttribute('href'))!);
    expect(otica.pathname).toBe(`/${OTICA}`);
    expect(joia.pathname).toBe(`/${JOALHERIA}`);
    const text = otica.searchParams.get('text')!;
    expect(text).toContain('Olá! Encontrei este produto no site da Celes e gostaria de consultar o valor e a disponibilidade.');
    expect(text).toMatch(/Produto: .+\nReferência: DEMO-\d+/);
    await expect(oticaLink).toHaveAttribute('target', '_blank');
    await expect(oticaLink).toHaveAttribute('rel', /noopener/);
  });

  test('modal: abre, mostra os dados, fecha com Esc e devolve o foco', async ({ page }) => {
    await page.goto('/#produtos');
    const trigger = page.locator('[data-product-open]').nth(1);
    const name = (await trigger.textContent())!.trim();
    await trigger.click();
    const modal = page.locator('[data-product-modal]');
    await expect(modal).toBeVisible();
    await expect(page.locator('#pmodal-title')).toHaveText(name);
    await expect(page.locator('[data-modal-price]')).toHaveText('Consulte o valor');
    await expect(page).toHaveURL(/#produto-/);
    const wa = new URL((await page.locator('[data-modal-wa]').getAttribute('href'))!);
    expect(wa.hostname).toBe('wa.me');
    expect(wa.searchParams.get('text')).toContain(`Produto: ${name}`);

    await page.locator('[data-modal-zoom]').click();
    await expect(page.locator('[data-modal-zoom]')).toHaveAttribute('aria-pressed', 'true');

    await page.keyboard.press('Escape');
    await expect(modal).toBeHidden();
    await expect(trigger).toBeFocused();
    await expect(page).toHaveURL(/#produtos$/);
  });

  test('link direto #produto-<id> abre o modal', async ({ page }) => {
    await page.goto('/#produto-aliancas-classicas');
    await expect(page.locator('[data-product-modal]')).toBeVisible();
    await expect(page.locator('#pmodal-title')).toHaveText('Alianças clássicas');
  });
});

test.describe('atendimento e lojas', () => {
  test('botão flutuante: oculto no topo, abre o seletor com os dois departamentos', async ({ page }) => {
    await page.goto('/');
    const toggle = page.locator('[data-wa-toggle]');
    await expect(toggle).toBeHidden();
    await page.locator('#produtos').scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 400);
    await expect(toggle).toBeVisible();
    await toggle.click();
    const panel = page.locator('[data-wa-panel]');
    await expect(panel).toBeVisible();
    const hrefs = await panel.locator('a').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
    expect(hrefs.some((h) => h.includes(OTICA))).toBe(true);
    expect(hrefs.some((h) => h.includes(JOALHERIA))).toBe(true);
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
    await expect(toggle).toBeFocused();
  });

  test('botões [data-wa-open] abrem o mesmo seletor', async ({ page }) => {
    await page.goto('/');
    await page.locator('.site-header__wa').click();
    await expect(page.locator('[data-wa-panel]')).toBeVisible();
  });

  test('lojas: rotas, telefone e alternância do mapa', async ({ page }) => {
    await page.goto('/#lojas');
    const routes = page.locator('a[data-track="directions_click"]');
    await expect(routes).toHaveCount(2);
    const r1 = new URL((await routes.nth(0).getAttribute('href'))!);
    const r2 = new URL((await routes.nth(1).getAttribute('href'))!);
    expect(r1.searchParams.get('destination')).toContain('2368');
    expect(r2.searchParams.get('destination')).toContain('2337');
    await expect(page.locator('a[data-track="phone_click"]').first()).toHaveAttribute('href', 'tel:+551736243333');

    const map = page.locator('[data-store-map]');
    await expect(map).toHaveAttribute('src', /2368/);
    await expect(map).toHaveAttribute('loading', 'lazy');
    await page.locator('[data-store-tab="loja-02"]').click();
    await expect(map).toHaveAttribute('src', /2337/);
    await expect(page.locator('[data-store-tab="loja-02"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-map-address]')).toContainText('2337');

    // Prévia: avaliações aparecem marcadas "a confirmar" enquanto o Place ID não for validado.
    const reviews = page.locator('a[data-track="reviews_click"]');
    await expect(reviews).toHaveCount(2);
    await expect(page.locator('.store__reviews .pending-tag').first()).toHaveText(/a confirmar/i);
  });

  test('"Ver no mapa" troca a loja do mapa e rola até ele', async ({ page }) => {
    await page.goto('/#lojas');
    await page.locator('[data-store-map-link="loja-02"]').click();
    await expect(page).toHaveURL(/#mapa$/);
    await expect(page.locator('[data-store-map]')).toHaveAttribute('src', /2337/);
    await expect(page.locator('[data-store-tab="loja-02"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#mapa')).toBeInViewport();
  });

  test('Instagram aponta para o perfil oficial', async ({ page }) => {
    await page.goto('/');
    const links = page.locator('a[href^="https://www.instagram.com/"]');
    expect(await links.count()).toBeGreaterThan(2);
    for (const href of await links.evaluateAll((as) => as.map((a) => a.getAttribute('href')))) {
      expect(href).toBe('https://www.instagram.com/otica_celes_jales/');
    }
    // Sempre em nova aba, com rel seguro.
    for (const [target, rel] of await links.evaluateAll((as) => as.map((a) => [a.getAttribute('target'), a.getAttribute('rel')]))) {
      expect(target).toBe('_blank');
      expect(rel).toMatch(/noopener/);
    }
    await expect(page.locator('#instagram a.instagram__cta')).toContainText('Conheça nosso Instagram');
  });

  test('perguntas frequentes abrem e fecham', async ({ page }) => {
    await page.goto('/#perguntas-frequentes');
    const first = page.locator('details.qa').first();
    await first.locator('summary').click();
    await expect(first).toHaveAttribute('open', '');
    await first.locator('summary').click();
    await expect(first).not.toHaveAttribute('open', '');
  });

  test('prévia: respostas não confirmadas da FAQ aparecem marcadas', async ({ page }) => {
    await page.goto('/#perguntas-frequentes');
    const shipping = page.locator('details.qa', { hasText: 'outras cidades' });
    await shipping.locator('summary').click();
    await expect(shipping.locator('.pending-tag')).toHaveText(/a confirmar/i);
    const confirmed = page.locator('details.qa', { hasText: 'O que a Celes vende?' });
    await confirmed.locator('summary').click();
    await expect(confirmed.locator('.pending-tag')).toHaveCount(0);
  });

  test('nenhum serviço clínico é anunciado', async ({ page }) => {
    await page.goto('/');
    const text = (await page.locator('main').innerText()).toLowerCase();
    for (const word of ['exame de vista', 'exames de vista', 'consulta oftalmológica', 'oftalmologista', 'optometrista']) {
      expect(text).not.toContain(word);
    }
  });
});

test.describe('acessibilidade e páginas auxiliares', () => {
  test('sem violações sérias ou críticas (axe)', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).exclude('iframe').analyze();
    const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
  });

  test('axe no modal aberto e na política de privacidade', async ({ page }) => {
    await page.goto('/#produto-oculos-sol-tartaruga');
    await expect(page.locator('[data-product-modal]')).toBeVisible();
    let results = await new AxeBuilder({ page }).include('[data-product-modal]').analyze();
    expect(results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')).toEqual([]);

    await page.goto('/privacidade/');
    await expect(page.locator('h1')).toContainText('Política de');
    results = await new AxeBuilder({ page }).analyze();
    expect(results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')).toEqual([]);
  });

  test('pular para o conteúdo funciona pelo teclado', async ({ page }) => {
    test.skip(!isDesktop(page), 'teclado físico');
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skip = page.locator('.skip-link');
    await expect(skip).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('#conteudo')).toBeFocused();
  });

  test('404 estilizada e não indexável', async ({ page }) => {
    const response = await page.goto('/pagina-que-nao-existe/');
    expect(response?.status()).toBe(404);
    await expect(page.locator('h1')).toContainText('não está');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  });

  test('robots.txt e sitemap', async ({ request }) => {
    const robots = await (await request.get('/robots.txt')).text();
    expect(robots).toContain('User-agent: *');
    const sitemap = await request.get('/sitemap-index.xml');
    expect(sitemap.ok()).toBe(true);
    const urls = await (await request.get('/sitemap-0.xml')).text();
    expect(urls).toContain('/privacidade/');
    expect(urls).not.toContain('404');
  });
});
