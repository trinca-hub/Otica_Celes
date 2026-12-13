/**
 * Modal de detalhes do produto (<dialog> nativo: foco preso, Esc, inert no fundo).
 * - Abre pelo card, ou direto por link compartilhado: /#produto-<id>
 * - Galeria com ampliação por clique/teclado
 * - Compartilhar: Web Share API, com cópia do link como alternativa
 */
import { track } from './tracking';

interface ModalImage {
  src: string;
  srcset: string;
  alt: string;
}
interface ModalProduct {
  id: string;
  name: string;
  category: string;
  brand: string;
  description: string;
  reference: string;
  price: string;
  whatsapp: string;
  channel: string;
  department: string;
  illustrative: boolean;
  images: ModalImage[];
}

const dialog = document.querySelector<HTMLDialogElement>('[data-product-modal]');
const dataEl = document.getElementById('products-data');

if (dialog && dataEl) {
  const products = new Map<string, ModalProduct>(
    (JSON.parse(dataEl.textContent || '[]') as ModalProduct[]).map((p) => [p.id, p]),
  );
  const modal: HTMLDialogElement = dialog;
  const $ = <T extends HTMLElement>(sel: string) => modal.querySelector<T>(sel)!;

  const stage = $<HTMLButtonElement>('[data-modal-zoom]');
  const image = $<HTMLImageElement>('[data-modal-image]');
  const zoomLabel = $<HTMLElement>('[data-modal-zoom-label]');
  const thumbs = $<HTMLUListElement>('[data-modal-thumbs]');
  const wa = $<HTMLAnchorElement>('[data-modal-wa]');
  const shareButton = $<HTMLButtonElement>('[data-modal-share]');
  const shareLabel = $<HTMLElement>('[data-modal-share-label]');
  const demoTag = dialog.querySelector<HTMLElement>('[data-modal-demo]');
  const note = dialog.querySelector<HTMLElement>('[data-modal-note]');

  let current: ModalProduct | null = null;
  let opener: HTMLElement | null = null;

  const setZoom = (on: boolean) => {
    stage.setAttribute('aria-pressed', String(on));
    zoomLabel.textContent = on ? 'Reduzir' : 'Ampliar';
    if (!on) image.style.transformOrigin = '';
  };

  const showImage = (index: number) => {
    const img = current?.images[index];
    if (!img) return;
    setZoom(false);
    image.src = img.src;
    image.srcset = img.srcset;
    image.sizes = '(min-width: 52rem) 36rem, 100vw';
    image.alt = img.alt;
    stage.setAttribute('aria-label', `${img.alt} — ampliar imagem`);
    thumbs.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-current', String(i === index)));
  };

  function fill(product: ModalProduct) {
    current = product;
    $('[data-modal-category]').textContent = product.category;
    $('[data-modal-name]').textContent = product.name;
    $('[data-modal-meta]').textContent = [product.brand, product.reference && `Ref. ${product.reference}`]
      .filter(Boolean)
      .join(' · ');
    $('[data-modal-desc]').textContent = product.description;
    $('[data-modal-price]').textContent = product.price;
    $('[data-modal-channel]').textContent = `Atendimento: ${product.channel}`;
    wa.href = product.whatsapp;
    wa.dataset.trackProductId = product.id;
    wa.dataset.trackDepartment = product.department;
    if (demoTag) demoTag.hidden = !product.illustrative;
    if (note) note.hidden = !product.illustrative;
    shareLabel.textContent = 'Compartilhar';

    thumbs.replaceChildren(
      ...(product.images.length > 1
        ? product.images.map((img, i) => {
            const li = document.createElement('li');
            const button = document.createElement('button');
            button.type = 'button';
            button.setAttribute('aria-label', `Ver imagem ${i + 1} de ${product.images.length}`);
            const thumb = document.createElement('img');
            thumb.src = img.src;
            thumb.alt = '';
            button.append(thumb);
            button.addEventListener('click', () => showImage(i));
            li.append(button);
            return li;
          })
        : []),
    );
    thumbs.hidden = product.images.length < 2;
    showImage(0);
  }

  function open(id: string, trigger?: HTMLElement | null) {
    const product = products.get(id);
    if (!product) return;
    opener = trigger ?? null;
    fill(product);
    if (!modal.open) modal.showModal();
    document.documentElement.style.overflow = 'hidden';
    history.replaceState(null, '', `#produto-${id}`);
    track('product_view', { product_id: id, department: product.department });
  }

  dialog.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    setZoom(false);
    if (location.hash.startsWith('#produto-')) history.replaceState(null, '', '#produtos');
    // Devolve o foco a quem abriu (ou ao card, quando veio por link).
    const fallback = current ? document.querySelector<HTMLElement>(`[data-product-open="${current.id}"]`) : null;
    (opener ?? fallback)?.focus({ preventScroll: true });
  });

  $('[data-modal-close]').addEventListener('click', () => dialog.close());
  // Clique fora do conteúdo (no backdrop) fecha.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  // Ampliação
  stage.addEventListener('click', (event) => {
    const on = stage.getAttribute('aria-pressed') !== 'true';
    setZoom(on);
    if (on && event.detail > 0) {
      const rect = stage.getBoundingClientRect();
      image.style.transformOrigin = `${((event.clientX - rect.left) / rect.width) * 100}% ${((event.clientY - rect.top) / rect.height) * 100}%`;
    }
  });
  stage.addEventListener('pointermove', (event) => {
    if (stage.getAttribute('aria-pressed') !== 'true' || event.pointerType === 'touch') return;
    const rect = stage.getBoundingClientRect();
    image.style.transformOrigin = `${((event.clientX - rect.left) / rect.width) * 100}% ${((event.clientY - rect.top) / rect.height) * 100}%`;
  });

  // Compartilhar
  shareButton.addEventListener('click', async () => {
    if (!current) return;
    const url = `${location.origin}${location.pathname}#produto-${current.id}`;
    const data = { title: `${current.name} — Celes`, text: `${current.name} no mostruário da Celes`, url };
    try {
      if (navigator.share) {
        await navigator.share(data);
      } else {
        await navigator.clipboard.writeText(url);
        shareLabel.textContent = 'Link copiado';
      }
      track('product_share', { product_id: current.id });
    } catch {
      /* compartilhamento cancelado */
    }
  });

  // Abertura pelos cards
  document.addEventListener('click', (event) => {
    const trigger = (event.target as HTMLElement).closest<HTMLElement>('[data-product-open]');
    if (trigger?.dataset.productOpen) open(trigger.dataset.productOpen, trigger);
  });

  // Links diretos (#produto-<id>)
  const fromHash = () => {
    const match = location.hash.match(/^#produto-(.+)$/);
    if (match?.[1] && products.has(match[1])) open(match[1]);
  };
  window.addEventListener('hashchange', fromHash);
  fromHash();
}
