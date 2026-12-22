(() => {
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
  window.gtag('js', new Date());
  window.gtag('config', 'G-GH3TMXK9DQ');
  document.addEventListener('click', event => {
    const a = event.target.closest('a[data-lead-source]');
    if (!a) return;
    const name = a.href.startsWith('tel:') ? 'click_phone' : 'click_whatsapp';
    window.gtag('event', name, {lead_source: a.dataset.leadSource, language: 'es'});
  });
})();
