/**
 * Cabeçalho: estado ao rolar, seção ativa e menu mobile.
 */
const header = document.querySelector<HTMLElement>('[data-header]');
const menu = document.getElementById('mobile-menu') as HTMLDialogElement | null;
const openButton = document.querySelector<HTMLButtonElement>('[data-menu-open]');

// Borda do cabeçalho depois do topo da página.
if (header) {
  const sentinel = document.createElement('div');
  sentinel.setAttribute('aria-hidden', 'true');
  sentinel.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:1px;pointer-events:none;';
  document.body.prepend(sentinel);
  new IntersectionObserver(([entry]) => {
    header.toggleAttribute('data-scrolled', !entry?.isIntersecting);
  }).observe(sentinel);
}

// Seção ativa no menu.
const links = new Map<string, HTMLAnchorElement>();
document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]').forEach((a) => {
  const id = a.dataset.navLink;
  if (id) links.set(id, a);
});

const sections = [...links.keys()]
  .map((id) => document.getElementById(id))
  .filter((el): el is HTMLElement => Boolean(el));

if (sections.length) {
  const visible = new Map<string, number>();
  const setActive = () => {
    let best: string | null = null;
    let ratio = 0;
    visible.forEach((r, id) => {
      if (r > ratio) {
        ratio = r;
        best = id;
      }
    });
    links.forEach((a, id) => {
      if (id === best) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
      setActive();
    },
    { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] },
  );
  sections.forEach((s) => observer.observe(s));
}

// Menu mobile (dialog nativo: foco preso e Esc já vêm do navegador).
if (menu && openButton) {
  openButton.addEventListener('click', () => {
    menu.showModal();
    openButton.setAttribute('aria-expanded', 'true');
    document.documentElement.style.overflow = 'hidden';
  });
  menu.addEventListener('close', () => {
    openButton.setAttribute('aria-expanded', 'false');
    document.documentElement.style.overflow = '';
  });
  const closeMenu = () => {
    document.documentElement.style.overflow = '';
    menu.close();
  };
  menu.querySelector('[data-menu-close]')?.addEventListener('click', closeMenu);
  menu.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    // Links: fecha antes da navegação por âncora; clique no fundo também fecha.
    if (target.closest('a') || target === menu) closeMenu();
  });
}
