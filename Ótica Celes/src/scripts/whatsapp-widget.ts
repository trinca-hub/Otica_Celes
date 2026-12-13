/**
 * Seletor de atendimento pelo WhatsApp.
 * - Botão flutuante e qualquer [data-wa-open] abrem o painel com os dois departamentos.
 * - Esc, clique fora ou o botão "Fechar" fecham e devolvem o foco.
 * - O botão some quando o CTA final, o rodapé ou um modal estão em tela.
 */
import { track } from './tracking';

const root = document.querySelector<HTMLElement>('[data-wa]');

if (root) {
  const panel = root.querySelector<HTMLElement>('[data-wa-panel]')!;
  const toggle = root.querySelector<HTMLAnchorElement>('[data-wa-toggle]')!;
  let returnFocus: HTMLElement | null = null;

  // Com JavaScript o link vira botão de abrir o painel.
  toggle.setAttribute('role', 'button');
  toggle.setAttribute('aria-haspopup', 'dialog');

  const isOpen = () => !panel.hidden;

  function openPanel(trigger: HTMLElement, source: string) {
    returnFocus = trigger;
    panel.hidden = false;
    root!.toggleAttribute('data-open', true);
    toggle.setAttribute('aria-expanded', 'true');
    document.querySelectorAll('[data-wa-open]').forEach((b) => b.setAttribute('aria-expanded', 'true'));
    panel.querySelector<HTMLElement>('a, button')?.focus();
    track('whatsapp_click', { source });
  }

  function closePanel(restoreFocus = true) {
    if (!isOpen()) return;
    panel.hidden = true;
    root!.removeAttribute('data-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.querySelectorAll('[data-wa-open]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
    if (restoreFocus) returnFocus?.focus({ preventScroll: true });
  }

  toggle.addEventListener('click', (event) => {
    event.preventDefault();
    if (isOpen()) closePanel();
    else openPanel(toggle, 'floating');
  });

  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    const opener = target.closest<HTMLElement>('[data-wa-open]');
    if (opener) {
      event.preventDefault();
      if (isOpen() && returnFocus === opener) closePanel();
      else openPanel(opener, opener.dataset.trackSource ?? 'button');
      return;
    }
    if (target.closest('[data-wa-close]')) {
      closePanel();
      return;
    }
    // Clique fora do painel fecha (sem roubar o foco do que foi clicado).
    if (isOpen() && !root.contains(target)) closePanel(false);
  });

  // Escolher um departamento fecha o painel (a conversa abre em nova aba).
  panel.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) window.setTimeout(() => closePanel(false), 0);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) closePanel();
  });

  // Esconde o botão onde ele atrapalha (CTA final e rodapé já têm os contatos).
  const hideWhen = [...document.querySelectorAll<HTMLElement>('[data-wa-hide]')];
  const visible = new Set<Element>();
  if (hideWhen.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) =>
          e.isIntersecting && e.intersectionRatio >= 0.15 ? visible.add(e.target) : visible.delete(e.target),
        );
        root.toggleAttribute('data-concealed', visible.size > 0);
        root.setAttribute('data-ready', '');
        if (visible.size > 0) closePanel(false);
      },
      { threshold: 0.15 },
    );
    hideWhen.forEach((el) => io.observe(el));
  } else {
    root.setAttribute('data-ready', '');
  }

  // Modais abertos (produto, menu) também escondem o botão.
  const dialogs = [...document.querySelectorAll('dialog')];
  const syncDialogs = () => {
    const anyOpen = dialogs.some((d) => d.open);
    root.toggleAttribute('data-dialog', anyOpen);
    if (anyOpen) closePanel(false);
  };
  const mo = new MutationObserver(syncDialogs);
  dialogs.forEach((d) => mo.observe(d, { attributes: true, attributeFilter: ['open'] }));
}
