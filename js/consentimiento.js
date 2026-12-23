/* Consentimiento de cookies de Seliana Psicología.

   - El panel es PD Cookie Consent (ONCIBER / Privacy Driver).
   - Google Tag Manager, y con él Google Analytics, NO se carga hasta que la
     persona lo acepta. Si lo rechaza, no se carga nada de Google.
   - Este archivo es el mismo en todas las páginas: no hay que pegar códigos de
     Google sueltos en el HTML. Las etiquetas nuevas se añaden dentro de
     Google Tag Manager. */
(() => {
  'use strict';

  const CONTENEDOR = 'GTM-56KZNXGG';
  const POLITICA = 'https://selianapsicologia.com/aviso-cookies';

  const config = {
    brand: { dev: true, name: 'ONCIBER', url: 'https://onciber.com', websiteOwner: 'Seliana Psicología' },
    defaultLang: 'es',
    consentDays: 180,
    cookiePolicyLink: POLITICA,
    hideModalIn: [POLITICA, `${POLITICA}.html`],
    styles: {
      position: 'bottom-left',
      primaryButton: { bgColor: '#03738A', txtColor: '#FFFFFF' },
      secondaryButton: { bgColor: '#DFF1F4', txtColor: '#0B2F3A' },
      rejectButton: { bgColor: '#03738A', txtColor: '#FFFFFF' },
    },
  };
  const servicios = [
    { domain: 'googletagmanager.com', name: 'Google Analytics', actived: false, editable: true, visible: true },
    { domain: 'doubleclick.net', name: 'Google Ads', actived: false, editable: true, visible: true },
  ];

  // El panel lee su configuración del texto de un <script> de la página.
  const datos = document.createElement('script');
  datos.type = 'text/plain';
  datos.textContent = `PDCookieConsent.config(${JSON.stringify(config)});\nPDCookieConsent.blockList(${JSON.stringify(servicios)});`;
  document.head.append(datos);

  // Decisión guardada por el panel en la cookie «pd_cc».
  const aceptado = (nombre) => {
    const c = document.cookie.match(/(?:^|;\s*)pd_cc=([^;]*)/);
    if (!c) return false;
    for (const leer of [(x) => x, decodeURIComponent]) {
      try {
        const lista = JSON.parse(leer(c[1])).blockList || [];
        return lista.some((s) => s.name === nombre && s.actived === true);
      } catch { /* se prueba la otra forma */ }
    }
    return false;
  };

  const medir = aceptado('Google Analytics');
  const anunciar = aceptado('Google Ads');
  if (!medir && !anunciar) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('consent', 'default', {
    analytics_storage: medir ? 'granted' : 'denied',
    ad_storage: anunciar ? 'granted' : 'denied',
    ad_user_data: anunciar ? 'granted' : 'denied',
    ad_personalization: anunciar ? 'granted' : 'denied',
  });
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });

  const cargar = () => {
    const g = document.createElement('script');
    g.async = true;
    g.src = `https://www.googletagmanager.com/gtm.js?id=${CONTENEDOR}`;
    document.head.append(g);
  };
  // Después de pintar la página, para que medir no la haga más lenta.
  if (document.readyState === 'complete') cargar();
  else addEventListener('load', () => setTimeout(cargar, 0), { once: true });
})();
