const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;
let gaInitialized = false;

export function initGA4() {
  if (typeof window === 'undefined' || gaInitialized || !GA_ID) return;
  gaInitialized = true;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}

export function trackPhoneClick(source = 'site') {
  trackEvent('phone_click', { event_category: 'engagement', event_label: source });
}

export function trackWhatsAppClick(source = 'site') {
  trackEvent('whatsapp_click', { event_category: 'engagement', event_label: source });
}

export function trackEmailClick(source = 'site') {
  trackEvent('email_click', { event_category: 'engagement', event_label: source });
}

export function trackFormSubmit(formType = 'quote') {
  trackEvent('generate_lead', { event_category: 'conversion', event_label: formType });
}
