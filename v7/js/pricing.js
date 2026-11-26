/* ─────────────────────────────────────────────────────────────────────────
   Dynamic geo-based pricing for the Orivelle FungOpen EN landing page.

   Detects the visitor's country and swaps the two product prices in the
   article — the single pen and the per-pen price of the 6-pen bundle — to
   the local currency, in the format the checkout itself uses.
   Defaults to USD if detection fails or the country isn't in the table.

   Price data read from the Orivelle checkout on 2026-11-26
   (cart.tryorivelle.com/ap/products-order/<geo>…), 1x offer of the
   50 / 60 / 70 % tier that this page advertises:

     checkout          1x (was)             6x, per pen
     us-sub-5          $19.99 ($39.99)      $9.99        <- the page's default
     uk-sub-5          £16.95 (£33.90)      £8.99
     de, eu, fr, it…   19.99 € (39.99 €)    9.99 €
     ch                CHF 19.99 (39.99)    CHF 9.99
     dk                149.00 kr (299.00)   75.00 kr
     no                199.00 kr (400.00)   99.00 kr
     se                199.00 kr (400.00)   99.00 kr
     ca, il            $19.99 — USD, as us

   ───────────────────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  /* What the article shows: the 1-pen price ("less than …"), and the
     "less than … per pen" figure of the 6-pen bundle (9.99 -> 10). */
  var PRICES = {
    USD: { pen: '$19.99',    pen6: '10$' },
    GBP: { pen: '£16.95',    pen6: '£9' },
    EUR: { pen: '19.99 €',   pen6: '10 €' },
    CHF: { pen: 'CHF 19.99', pen6: 'CHF 10' },
    DKK: { pen: '149.00 kr', pen6: '75 kr' },
    NOK: { pen: '199.00 kr', pen6: '100 kr' },
    SEK: { pen: '199.00 kr', pen6: '100 kr' }
  };

  var DEFAULT = 'USD';

  /* Countries that do not use the default. US, CA and IL check out in USD
     too; AU, NZ and the rest have no checkout of their own and keep USD. */
  var CURRENCY_BY_COUNTRY = {
    GB: 'GBP', GG: 'GBP', JE: 'GBP', IM: 'GBP',
    CH: 'CHF', DK: 'DKK', NO: 'NOK', SE: 'SEK',
    AT: 'EUR', BE: 'EUR', BG: 'EUR', CY: 'EUR', DE: 'EUR', EE: 'EUR', ES: 'EUR',
    FI: 'EUR', FR: 'EUR', GR: 'EUR', HR: 'EUR', IE: 'EUR', IT: 'EUR', LT: 'EUR',
    LU: 'EUR', LV: 'EUR', MT: 'EUR', NL: 'EUR', PT: 'EUR', SI: 'EUR', SK: 'EUR'
  };

  function applyPrices(country) {
    var code = CURRENCY_BY_COUNTRY[country] || DEFAULT;
    var p = PRICES[code];

    document.querySelectorAll('[data-price="pen"]').forEach(function (el) {
      el.textContent = p.pen;
    });
    document.querySelectorAll('[data-price="pen6"]').forEach(function (el) {
      el.textContent = p.pen6;
    });

    /* Which row is on the page — handy when checking a live visitor. */
    document.documentElement.setAttribute('data-geo', country || 'unknown');
    document.documentElement.setAttribute('data-currency', code);
  }

  /* Country detection — same route as the bluelume pages (Cloudflare trace,
     then a geo-IP API), with Cloudflare's public trace in between: ipwho.is
     answers 429 once the visitor IP is shared or busy. First answer wins. */
  function traceCountry(text) {
    var m = text.match(/^loc=([A-Z]{2})$/m);
    if (!m) throw new Error('no loc in trace');
    return m[1];
  }

  var PROBES = [
    /* instant when the page is served behind Cloudflare — returns e.g. "loc=GB" */
    { url: '/cdn-cgi/trace', read: function (r) { return r.text().then(traceCountry); } },
    /* Cloudflare's public copy of the same endpoint (CORS-enabled) */
    { url: 'https://www.cloudflare.com/cdn-cgi/trace', read: function (r) { return r.text().then(traceCountry); } },
    /* free geo-IP APIs as the last resort */
    { url: 'https://ipwho.is/', read: function (r) { return r.json().then(function (d) {
      if (!d || !d.success || !d.country_code) throw new Error('no country');
      return d.country_code;
    }); } },
    { url: 'https://api.country.is/', read: function (r) { return r.json().then(function (d) {
      if (!d || !d.country) throw new Error('no country');
      return d.country;
    }); } }
  ];

  function detectCountry(callback) {
    var settled = false;

    function done(country) {
      if (settled) return;
      settled = true;
      callback(/^[A-Z]{2}$/.test(country || '') ? country : '');
    }

    function attempt(i) {
      if (i >= PROBES.length) return done('');
      var probe = PROBES[i];
      return fetch(probe.url, { cache: 'no-store' })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return probe.read(r); })
        .then(function (country) { done(country); })
        .catch(function () { return attempt(i + 1); });
    }

    try {
      attempt(0);
      /* Safety net: if detection takes >2s, show USD */
      setTimeout(function () { done(''); }, 2000);
    } catch (e) {
      done('');
    }
  }

  function init() {
    /* Preview any country without a VPN: index.html?geo=GB */
    var forced = /[?&]geo=([A-Za-z]{2})(?:&|$)/.exec(window.location.search);

    if (forced) applyPrices(forced[1].toUpperCase());
    else detectCountry(applyPrices);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
