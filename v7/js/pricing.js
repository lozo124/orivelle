/* ─────────────────────────────────────────────────────────────────────────
   Dynamic geo-based pricing for the Orivelle FungOpen EN landing page.

   Detects the visitor's country and swaps every dollar amount in the article
   to the local currency — the two product prices (the single pen, the per-pen
   price of the 6-pen bundle) and the five figures of the copy (the comparison
   list and the laser-treatment anecdote) — in the format the checkout itself
   uses. Defaults to USD if detection fails or the country isn't in the table.

   Product prices: the Orivelle checkout, read on 2026-11-26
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

   The other figures are the origin's own copy (USD) converted at the ECB
   reference rates of 2026-11-25 and rounded to two significant figures.

   ───────────────────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  /* What the article shows, per currency:
       pen        "Orivelle Pen: less than …"
       pen6       "6 Pen Bundle: … (less than … per pen!)"
       laser      "Laser Treatment: …"        pills       "Prescription Pills: …"
       podiatrist "Podiatrist Visits: …"      session     "$280 per session" (the anecdote)
       total      "I spent over $1,100"       wasted      "HUNDREDS of dollars"
     The amounts are plain text, exactly as on the origin — no wrapper elements,
     so the USD page has the origin's DOM. index.html only carries markers:
       data-next-price="key"  on the element whose next sibling text node holds the amount
       data-prices="key key"  on an element whose own text nodes hold them */
  var PRICES = {
    USD: { pen: '$19.99', pen6: '10$', laser: '$500-1,500', pills: '$400+', podiatrist: '$200+', session: '$280', total: '$1,100', wasted: 'HUNDREDS of dollars' },
    GBP: { pen: '£16.95', pen6: '£9', laser: '£380-1,100', pills: '£310+', podiatrist: '£150+', session: '£220', total: '£840', wasted: 'HUNDREDS of pounds' },
    EUR: { pen: '19.99 €', pen6: '10 €', laser: '460-1,400 €', pills: '370 €+', podiatrist: '180 €+', session: '260 €', total: '1,000 €', wasted: 'HUNDREDS of euros' },
    CHF: { pen: 'CHF 19.99', pen6: 'CHF 10', laser: 'CHF 420-1,200', pills: 'CHF 330+', podiatrist: 'CHF 170+', session: 'CHF 240', total: 'CHF 910', wasted: 'HUNDREDS of Swiss francs' },
    DKK: { pen: '149.00 kr', pen6: '75 kr', laser: '3,400-10,000 kr', pills: '2,700 kr+', podiatrist: '1,400 kr+', session: '2,000 kr', total: '7,500 kr', wasted: 'THOUSANDS of kroner' },
    NOK: { pen: '199.00 kr', pen6: '100 kr', laser: '4,900-15,000 kr', pills: '3,900 kr+', podiatrist: '2,000 kr+', session: '2,800 kr', total: '11,000 kr', wasted: 'THOUSANDS of kroner' },
    SEK: { pen: '199.00 kr', pen6: '100 kr', laser: '5,100-15,000 kr', pills: '4,100 kr+', podiatrist: '2,100 kr+', session: '2,900 kr', total: '11,000 kr', wasted: 'THOUSANDS of kronor' },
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

  /* Replaces the USD figure with the row's, inside one text node. */
  function swap(node, key, p) {
    var usd = PRICES.USD[key];
    if (node && node.nodeType === 3 && p[key] !== usd && node.data.indexOf(usd) !== -1) {
      node.data = node.data.split(usd).join(p[key]);
    }
  }

  function applyPrices(country) {
    var code = CURRENCY_BY_COUNTRY[country] || DEFAULT;
    var p = PRICES[code];

    document.querySelectorAll('[data-next-price]').forEach(function (el) {
      swap(el.nextSibling, el.getAttribute('data-next-price'), p);
    });
    document.querySelectorAll('[data-prices]').forEach(function (el) {
      el.getAttribute('data-prices').split(' ').forEach(function (key) {
        for (var n = el.firstChild; n; n = n.nextSibling) swap(n, key, p);
      });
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
