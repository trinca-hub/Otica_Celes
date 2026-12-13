/**
 * Mostruário: filtro por departamento e categoria, "ver mais" e estado vazio.
 * Sem JavaScript todas as peças continuam visíveis no HTML.
 *
 * O filtro também pode vir no endereço: /?departamento=joias#produtos
 * (usado pelos links de departamento das páginas internas).
 */
import { track } from './tracking';

const root = document.querySelector<HTMLElement>('[data-showcase]');

if (root) {
  const grid = root.querySelector<HTMLElement>('[data-showcase-grid]')!;
  const items = [...grid.querySelectorAll<HTMLElement>('[data-product]')];
  const filterButtons = [...root.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const subGroups = [...root.querySelectorAll<HTMLElement>('[data-subfilters]')];
  const status = root.querySelector<HTMLElement>('[data-showcase-status]');
  const empty = root.querySelector<HTMLElement>('[data-showcase-empty]');
  const more = root.querySelector<HTMLButtonElement>('[data-showcase-more]');

  let department = 'todos';
  let category = '';

  const labelFor = (id: string) =>
    filterButtons.find((b) => b.dataset.filter === id)?.firstChild?.textContent?.trim() ?? id;

  function render(announce = true) {
    const filtered = department !== 'todos';
    grid.toggleAttribute('data-filtered', filtered);

    let visible = 0;
    for (const item of items) {
      const match =
        (!filtered || item.dataset.department === department) && (!category || item.dataset.category === category);
      item.hidden = !match;
      if (match) visible += 1;
    }

    filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === department)));
    subGroups.forEach((g) => {
      const active = g.dataset.subfilters === department;
      g.hidden = !active;
      if (active) {
        g.querySelectorAll<HTMLButtonElement>('[data-category]').forEach((c) =>
          c.setAttribute('aria-pressed', String((c.dataset.category ?? '') === category)),
        );
      }
    });

    if (empty) empty.hidden = visible > 0;
    if (more) {
      const extra = items.filter((i) => i.hasAttribute('data-extra')).length;
      more.hidden = filtered || grid.hasAttribute('data-expanded') || extra === 0;
    }

    if (announce && status) {
      const where = filtered ? ` em ${category || labelFor(department)}` : '';
      status.textContent = visible === 1 ? `1 peça${where}` : `${visible} peças${where}`;
    }
  }

  function setFilter(next: string, nextCategory = '') {
    department = next;
    category = nextCategory;
    render();
    track('catalog_filter', { department: next, category: nextCategory || undefined });
  }

  filterButtons.forEach((button) =>
    button.addEventListener('click', () => setFilter(button.dataset.filter ?? 'todos')),
  );

  subGroups.forEach((group) =>
    group.addEventListener('click', (event) => {
      const chip = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-category]');
      if (chip) setFilter(department, chip.dataset.category ?? '');
    }),
  );

  more?.addEventListener('click', () => {
    grid.setAttribute('data-expanded', '');
    const firstExtra = items.find((i) => i.hasAttribute('data-extra'));
    render();
    // Leva o foco para a primeira peça revelada.
    firstExtra?.querySelector<HTMLButtonElement>('[data-product-open]')?.focus({ preventScroll: false });
  });

  // Links dos departamentos aplicam o filtro antes da rolagem até o mostruário.
  document.querySelectorAll<HTMLAnchorElement>('[data-filter-link]').forEach((link) =>
    link.addEventListener('click', () => setFilter(link.dataset.filterLink ?? 'todos')),
  );

  // Filtro vindo do endereço (?departamento=<id>), quando o departamento existe.
  const fromUrl = new URLSearchParams(location.search).get('departamento');
  if (fromUrl && filterButtons.some((b) => b.dataset.filter === fromUrl)) department = fromUrl;

  render(false);
}
