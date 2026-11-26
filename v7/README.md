# orivelle/v7 — "FungOpen EN" advertorial (static clone)

Static clone of `https://ppadvert.com/landing/orivelle-fungopen-en/` — the
English Orivelle nail-pen advertorial ("My Doctor Said It'd Take Up To A Year
To Treat My Relentless Toenail Fungus…") with its discount wheel, built into
`orivelle/v7/`. The page is in US dollars as shipped; `js/pricing.js` puts all
its amounts in the visitor's currency (default USD).

## Structure

```
v7/
  index.html                 the page: origin DOM verbatim, head localised
  css/bootstrap.min.css      cdnjs Bootstrap 5.2.3, verbatim
  css/font-awesome.css       cdnjs Font Awesome 4.7.0, font source -> ../media/fonts/
  css/fonts.css              Open Sans + Source Sans 3 (Latin, Latin-Extended) -> ../media/fonts/
  css/styles-main.css        origin stylesheet, verbatim
  css/styles-breakingbad1.css  origin stylesheet, verbatim
  css/style.css              the origin's inline <style> (wheel + jump links), verbatim
  js/jquery.min.js           cdnjs jQuery 3.5.1, verbatim
  js/bootstrap.min.js        cdnjs Bootstrap 5.2.3, verbatim
  js/main.js                 origin behaviour (discount wheel), verbatim
  js/pricing.js              geo-based prices (added)
  media/images/              18 page images + favicon
  media/video/               fungus-20.mp4, fungus-17.mp4
  media/fonts/               8 Google Fonts woff2 + fontawesome-webfont.woff2
```

Open `index.html` from any static host; everything is relative. To preview a
country without a VPN add `?geo=GB` (any ISO code) to the URL.

## Prices by country

One currency per visitor for the whole page. **Only the single-pen price
follows the checkout**; every other amount on the page keeps the origin's
figure and merely changes its currency unit.

The single-pen price is the 1x offer of the 50 / 60 / 70 % tier this page
advertises (1 pen −50 %, 3 pens −60 %, 6 pens −70 %), read from the Orivelle
checkout on 2026-11-26 — the tier of
`cart.tryorivelle.com/ap/products-order/us-sub-5`:

| visitor from | currency | "Orivelle Pen: less than …" | checkout it comes from |
|---|---|---|---|
| US, CA, IL — and **everywhere else (default)** | USD | **$19.99** | `us-sub-5` (was $39.99) |
| GB (+ GG, JE, IM) | GBP | **£16.95** | `uk-sub-5` (was £33.90) |
| euro area (AT, BE, BG, CY, DE, EE, ES, FI, FR, GR, HR, IE, IT, LT, LU, LV, MT, NL, PT, SI, SK) | EUR | **19.99 €** | `de`, `eu`, `fr`, `it`, `es`, `fi`, `pt` (was 39.99 €) |
| CH | CHF | **CHF 19.99** | `ch` (was CHF 39.99) |
| DK | DKK | **149.00 kr** | `dk` (was 299.00 kr) |
| NO | NOK | **199.00 kr** | `no` (was 400.00 kr) |
| SE | SEK | **199.00 kr** | `se` (was 400.00 kr) |

The way each amount is written follows its checkout page ("Only £ 16.95",
"Nur 19.99 €", "Kun 149.00 kr"). CA checks out in USD (`ca`, `ca-fr-sub-5`);
AU, NZ and other countries have no checkout of their own and keep USD.

- **The article's other amounts keep their figures and change unit** — the
  comparison list, the laser anecdote, the 6-pack line and the testimonial:

  | | USD (as on the origin) | GBP | EUR | CHF |
  |---|---|---|---|---|
  | Laser treatment | $500-1,500 | £500-1,500 | 500-1,500 € | CHF 500-1,500 |
  | Prescription pills | $400+ | £400+ | 400 €+ | CHF 400+ |
  | Podiatrist visits | $200+ | £200+ | 200 €+ | CHF 200+ |
  | per session · spent over | $280 · $1,100 | £280 · £1,100 | 280 € · 1,100 € | CHF 280 · CHF 1,100 |
  | 6-pack, per pen | 10$ | £10 | 10 € | CHF 10 |
  | "HUNDREDS of …" | dollars | pounds | euros | Swiss francs |

  ("less than £10 / 10 € / CHF 10 per pen" holds: the checkout's 6-pack is
  £8.99 / 9.99 € / CHF 9.99 per pen.)
- **The kr currencies are the exception so far.** 1 USD is 7–10 kr, so the
  origin's figures with a "kr" unit would contradict the page itself ("less
  than 10 kr per pen" next to a single pen at 149 kr, where the checkout
  charges 75 kr per pen in the 6-pack). There the figures stay converted —
  the origin's USD figures at the ECB reference rates of 2026-11-25, rounded
  to two significant figures:

  | | DKK | NOK | SEK |
  |---|---|---|---|
  | Laser treatment | 3,400-10,000 kr | 4,900-15,000 kr | 5,100-15,000 kr |
  | Prescription pills | 2,700 kr+ | 3,900 kr+ | 4,100 kr+ |
  | Podiatrist visits | 1,400 kr+ | 2,000 kr+ | 2,100 kr+ |
  | per session · spent over | 2,000 kr · 7,500 kr | 2,800 kr · 11,000 kr | 2,900 kr · 11,000 kr |
  | 6-pack, per pen | 75 kr | 100 kr | 100 kr |
  | "HUNDREDS of …" | THOUSANDS of kroner | THOUSANDS of kroner | THOUSANDS of kronor |

  To apply the same-figures rule to them as well, delete `CONVERTED` in the
  build script and rebuild. No "$" or "dollar" is left in the article for any
  other currency.

- **Which rows the cart has.** `cart.tryorivelle.com/ap/products-order/<slug>`
  resolves for the one-time-purchase pages `us`, `uk`, `ca`, `il`, `de`, `eu`,
  `fr`, `it`, `es`, `fi`, `nl`, `pt`, `ch`, `dk`, `no`, `se`, the subscription
  pages `ca-sub`, `de-sub`, `eu-sub`, `fr-sub`, `it-sub`, `fi-sub`, `dk-sub`,
  and the numbered variants `us-sub-5/6/9/10/13/15`, `uk-sub-5/6/9/10/13`,
  `ca-fr-sub-5`. (AU, NZ, IE, AT, BE… have none.)
  Prices come in two tiers: **50 / 60 / 70 %** — every one-time-purchase page
  plus `us-sub-5/9/13`, `uk-sub-5/9/13`, `ca-fr-sub-5`, used here — and a
  **40 / 50 / 60 %** one: `us-sub-6/10/15`, `uk-sub-6/10`, `ca-sub`,
  `de-sub`, `eu-sub`, `fr-sub`, `it-sub`, `fi-sub`, `dk-sub` (1x $23.99 /
  £18.99 / €23.99 / 179 kr). If a country's traffic is ever routed to one of
  those, its row in `PRICES` (`js/pricing.js`) needs that 1x price instead.

### How the switch works (`js/pricing.js`)

Same route as the bluelume landers: the country is looked up on load and the
article's eight amounts get that country's text; anything not in the table, a
failed lookup or one that takes longer than 2 s falls back to the USD text
that is also in the HTML (so the page is never blank). The applied row is
mirrored on `<html data-geo="…" data-currency="…">`.

The amounts stay plain text, exactly as on the origin — no wrapper elements,
so the USD page is the origin's DOM and renders the same to the pixel. The
markers are attributes: `data-next-price="key"` on the element whose next
sibling text node holds the amount (`laser`, `pills`, `podiatrist`, `pen`,
`pen6`), `data-prices="key key"` on an element whose own text nodes hold them
(`session total`, `wasted`). In the USD row the script changes nothing.

Lookups, first answer wins: the page's own `/cdn-cgi/trace` (instant behind
Cloudflare) → `https://www.cloudflare.com/cdn-cgi/trace` (Cloudflare's public
copy, CORS-enabled; added because `ipwho.is` answers 429 from shared IPs) →
`ipwho.is` → `api.country.is`.

## Deliberate changes vs. the original

- **CTAs**: all 21 outbound links (offer button, pop-up link, age cards,
  "Claim My 70% Discount", final button, 11 footer links)
  `https://www.smartbuy4u.club/23XXMDR/BLQ3XX8/?sub2=--CLICK-ID--`
  → `https://track.healthdeepinsight.com/click`; `rel`/`target` unchanged.
  Their `data-cta="true"` hooks were read only by the removed click-ID script
  and are gone with it. The three policy links (sinofash.com) are unchanged.
- **Trackers**: the scripts Cloudflare injects at run time are not part of
  this copy (Clarity, AnyTrack, GTM `GTM-W3Z2KZLB`, the Binom click-ID script
  on `tracker.lsclicks.com`, the dormant mediago / taboola / newsbreak /
  outbrain / smartnews stubs). **MaxConv base code** on
  `track.healthdeepinsight.com` added in `<head>`; MaxConv then appends
  `mc_attr` / `mc_tid` to the track links itself.
- **Prices** geo-swapped as above (USD by default, as on the origin): the
  article's eight dollar amounts, replaced in place (markers only, no extra
  elements — see "How the switch works").
- **Date**: "LIMITED Discounted Supply AVAILABLE as of: 10.08.2026" (the day
  the origin was published) renders today, same DD.MM.YYYY format.
- **Footer copyright**: "©2026 betterfootcare.org" (the origin publisher's
  domain) → the current year and the domain the page is served from, taken
  from `location.hostname` at run time ("Orivelle" when there is none, e.g.
  opened from disk). For a fixed name instead, put it in `#copySite` and give
  that span a `data-fixed` attribute — the script then leaves it alone.
- **No bottom floating CTA** — per instruction for this page. The origin has
  none; the page's own in-flow buttons are all kept.
- **Third-party files are served locally** instead of cdnjs / Google Fonts.
  Font Awesome ships the woff2 only. Line endings CRLF → LF.
- **Kept on purpose**
  - *no `<!DOCTYPE>`*: the origin is served without one (quirks mode). With a
    doctype the page renders 11 px taller and line boxes shift, so the clone
    keeps the origin's document type;
  - `img/orivelle-pen-packaging.png` and `…-application.png` are JPEGs with a
    `.png` name on the origin — kept under the same names;
  - `<meta name="robots" content="nofollow, noindex">` and
    `<meta name="referrer" content="no-referrer">`;
  - the hidden first `<header class="… none">`;
  - the other US flavour of the origin's copy: the "better FOOTCARE" logo
    (an image), the footer phone line "US +1 (659) 224-2131", the Chicago
    podiatrist and the California expert.

## The discount wheel (origin behaviour, unchanged)

`SPIN` → the wheel turns for 7 s (`super-rotation`, overshoots then settles) →
at 8 s the wheel box slides away and the pop-up appears (dark overlay, white
card with the green tick badge: "Congratulations! You get Orivelle with a 70%
discount!" and the green **OK**) → at 10 s the offer box slides in below
(product photo, "Check Availability & Apply Discount →", availability date,
"Book your EXCLUSIVE OFFER with a 70% discount!") → **OK** fades the pop-up
out and scrolls to that offer box. The cursor accepts one spin only.

## Verification (2026-11-26, Chrome)

- **Desktop 1440, tablet 768, mobile 390**: page height, document mode and
  every rendered element's box / font / colours identical to the origin
  (365 of 367 elements exactly equal; the other 2 are the line boxes around
  the date, whose width depends on the digits shown); in the USD row the
  article's text is identical to the origin, slot for slot.
- **Pixel comparison, desktop and mobile, whole page** (16 483 px / 15 895 px):
  the only differing pixels are inside the two autoplaying videos; the pop-up
  state is pixel-identical.
- **Behaviour run vs. the origin** (desktop and mobile): videos play in view,
  the three green jump links end with their target mid-viewport, the wheel
  states at +0.4 s / +3.6 s / +8.1 s / +10.7 s / +11.6 s, pop-up geometry and
  texts, OK → offer box, page bottom, 21 CTA clicks not intercepted.
- **Prices**: all rows rendered via `?geo=…` (US, CA, GB, IE, DE, CH, DK, NO,
  SE, AU, unknown → USD); for every non-USD row no "$" or "dollar" is left in
  the article, and nothing overflows at 390 / 360 / 320 px.
- Console on a local test server: one expected 404 (`/cdn-cgi/trace` is not
  served off Cloudflare). MaxConv's `visit/log` call is CORS-blocked from a
  `127.0.0.1` test origin — the tracker's behaviour, not the page's.
- Opened straight from disk (`file://`) as well: styles, 22 images, fonts and
  both videos load, the country lookup succeeds through Cloudflare's public
  trace. Only MaxConv's `//track…` script needs an http(s) origin, so check
  the tracker on a server.
