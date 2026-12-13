/**
 * Consentimento real para o GA4: o gtag.js só é baixado depois do aceite.
 * A escolha fica salva neste navegador e pode ser revista em
 * "Preferências de cookies", no rodapé.
 */
const STORAGE_KEY = 'celes:consent:v1';
type Choice = 'granted' | 'denied';

const banner = document.querySelector<HTMLElement>('[data-consent]');
const measurementId = banner?.dataset.gaId;

const readChoice = (): Choice | null => {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
};

const saveChoice = (choice: Choice) => {
  try {
    localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    /* navegação privada: vale só nesta visita */
  }
};

let loaded = false;

function loadAnalytics(id: string) {
  if (loaded) {
    window.gtag?.('consent', 'update', { analytics_storage: 'granted' });
    return;
  }
  loaded = true;
  const w = window as unknown as { dataLayer: unknown[] };
  w.dataLayer = w.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  };
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  window.gtag('js', new Date());
  window.gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.append(script);
}

function revoke() {
  window.gtag?.('consent', 'update', { analytics_storage: 'denied' });
  // Remove os cookies do GA deste domínio.
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0]?.trim();
    if (name && /^_ga/.test(name)) {
      const host = location.hostname;
      const domains = ['', host, `.${host.replace(/^www\./, '')}`];
      domains.forEach((d) => {
        document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`;
      });
    }
  });
}

if (banner && measurementId) {
  const show = () => {
    banner.hidden = false;
  };
  const hide = () => {
    banner.hidden = true;
  };

  const initial = readChoice();
  if (initial === 'granted') loadAnalytics(measurementId);
  else if (initial === null) show();

  banner.querySelectorAll<HTMLButtonElement>('[data-consent-choice]').forEach((button) =>
    button.addEventListener('click', () => {
      const choice = button.dataset.consentChoice as Choice;
      saveChoice(choice);
      if (choice === 'granted') loadAnalytics(measurementId);
      else revoke();
      hide();
    }),
  );

  document.querySelectorAll<HTMLButtonElement>('[data-consent-open]').forEach((button) =>
    button.addEventListener('click', () => {
      show();
      banner.querySelector<HTMLButtonElement>('[data-consent-choice]')?.focus();
    }),
  );
}
