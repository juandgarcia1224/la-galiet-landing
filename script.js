/**
 * La Galiet Landing — script.js
 * Manejo de clics en botones partner (Rappi / DiDi).
 * Dispara eventos de Meta Pixel y luego redirige.
 *
 * Nota: GA4 está omitido en esta versión. Si más adelante se agrega,
 * se reactivan eventos gtag con guarda `if (typeof gtag === 'function')`.
 */

(function () {
  'use strict';

  /* ── Configuración de partners ───────────────────────── */
  var PARTNERS = {
    rappi: {
      url: 'https://rappi.onelink.me/C1mS/rwsvzpkr',
      pixelEvents: [
        { method: 'trackCustom', name: 'Click_Rappi',     params: null },
        { method: 'track',       name: 'Lead',            params: { partner: 'rappi' } },
        { method: 'trackCustom', name: 'Outbound_Click',  params: { partner: 'rappi' } },
      ],
    },
    didi: {
      url: 'https://d.didiglobal.com/owMgN0N',
      pixelEvents: [
        { method: 'trackCustom', name: 'Click_DiDi',      params: null },
        { method: 'track',       name: 'Lead',            params: { partner: 'didi' } },
        { method: 'trackCustom', name: 'Outbound_Click',  params: { partner: 'didi' } },
      ],
    },
  };

  /* ── Disparo de eventos Meta Pixel ───────────────────── */
  function firePixelEvents(events) {
    if (typeof fbq !== 'function') return;
    events.forEach(function (evt) {
      if (evt.params) {
        fbq(evt.method, evt.name, evt.params);
      } else {
        fbq(evt.method, evt.name);
      }
    });
  }

  /* ── Handler principal ───────────────────────────────── */
  function handlePartnerClick(e) {
    var btn = e.currentTarget;
    var partner = btn.getAttribute('data-partner');
    var config  = PARTNERS[partner];

    if (!config) return;

    e.preventDefault();

    firePixelEvents(config.pixelEvents);

    /*
     * Delay de 300ms: tiempo mínimo para que los beacons
     * de Pixel salgan antes de navegar.
     */
    setTimeout(function () {
      window.location.href = config.url;
    }, 300);
  }

  /* ── Reveal on scroll ────────────────────────────────── */
  function initReveal() {
    var nodes = document.querySelectorAll('.reveal');
    if (!nodes.length) return;

    /* Fallback: si no existe IntersectionObserver, mostramos todo. */
    if (typeof IntersectionObserver === 'undefined') {
      nodes.forEach(function (n) { n.classList.add('is-in'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    });

    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ── Inicialización ──────────────────────────────────── */
  function init() {
    var buttons = document.querySelectorAll('[data-partner]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', handlePartnerClick);
    });

    initReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
