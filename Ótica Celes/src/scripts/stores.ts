/**
 * Alternância do mapa entre as lojas. O mapa da Loja 01 já vem no HTML
 * (carregamento preguiçoso nativo); aqui só trocamos a origem do iframe.
 *
 * Duas formas de trocar a loja:
 *  - as abas acima do mapa (`data-store-tab`);
 *  - o link "Ver no mapa" de cada cartão (`data-store-map-link`), que aponta
 *    para #mapa: o navegador rola até o mapa e aqui só selecionamos a loja.
 */
import { track } from './tracking';

interface MapEntry {
  id: string;
  src: string;
  title: string;
  place: string;
  address: string;
}

const root = document.querySelector<HTMLElement>('[data-stores]');
const data = document.getElementById('stores-map-data');

if (root && data) {
  const entries = JSON.parse(data.textContent || '[]') as MapEntry[];
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-store-tab]')];
  const frame = root.querySelector<HTMLIFrameElement>('[data-store-map]');
  const address = root.querySelector<HTMLElement>('[data-map-address]');
  const open = root.querySelector<HTMLAnchorElement>('[data-map-open]');

  const select = (id: string | undefined, source: 'tab' | 'card') => {
    const entry = entries.find((e) => e.id === id);
    const current = tabs.find((t) => t.getAttribute('aria-pressed') === 'true');
    if (!entry || current?.dataset.storeTab === entry.id) return;
    tabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.storeTab === entry.id)));
    if (frame) {
      frame.src = entry.src;
      frame.title = entry.title;
    }
    if (address) address.textContent = entry.address;
    if (open) open.href = entry.place;
    track('store_select', { store: entry.id, source });
  };

  tabs.forEach((tab) => tab.addEventListener('click', () => select(tab.dataset.storeTab, 'tab')));

  root.querySelectorAll<HTMLAnchorElement>('[data-store-map-link]').forEach((link) =>
    link.addEventListener('click', () => select(link.dataset.storeMapLink, 'card')),
  );
}
