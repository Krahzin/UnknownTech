# UnknownTech

Storefront for a PC parts / peripherals / prebuilt business in Lebanon.
Plain HTML, CSS and JavaScript — no build step, no framework, no dependencies.
Hosted on GitHub Pages; content is edited through [Pages CMS](https://app.pagescms.org).

- **Language:** English (default) and Arabic with full RTL, toggled in the header.
- **Theme:** light / dark, follows the OS on first visit, then remembers the choice.
- **Payments:** none online. The cart builds a WhatsApp message and that's the checkout.
- **Prices:** USD only.

## Structure

```
index.html            Home
shop.html             Full catalog with search, category chips, sorting
prebuilts.html        Prebuilt systems
contact.html          Contact details, payment info, FAQ
404.html              Not-found page

assets/css/styles.css Design tokens, layout, components, RTL, responsive
assets/js/i18n.js     EN/AR dictionary + language switching
assets/js/store.js    Catalog loading, cart state, WhatsApp message builder
assets/js/ui.js       Rendering, cart drawer, quick view, theme
assets/img/products/  Placeholder SVGs (replace with real photos via the CMS)
assets/img/unknowntech_dark_logo.png   Logo shown in dark theme + favicon
assets/img/unknowntech_light_logo.png  Logo shown in light theme

data/products.json    Product catalog
data/categories.json  Category list, labels and icons
data/site.json        Phone, WhatsApp, email, hours, location, hero copy

.pages.yml            Pages CMS admin configuration
OWNER-GUIDE.md        Step-by-step guide for whoever edits the shop
```

## Running locally

The pages load their catalog with `fetch()`, so opening `index.html` from disk
will show an empty catalog. Serve the folder over HTTP instead:

- VS Code: install the **Live Server** extension, right-click `index.html` → *Open with Live Server*.
- Or, if Node is available: `npx serve .`
- Or, if Python is available: `python -m http.server 8000`

## Deploying

1. Push to the `main` branch of `github.com/Krahzin/UnknownTech`.
2. Repository **Settings → Pages → Build and deployment**.
   Source: *Deploy from a branch*. Branch: `main`, folder `/ (root)`. Save.
3. Wait for the first build (about a minute). The site appears at
   `https://krahzin.github.io/UnknownTech/`.
4. Every later push to `main` republishes automatically.

Because Pages serves from a sub-path, image paths in the catalog are normalised
to stay relative (see `imgOf()` in `assets/js/ui.js`). Keep new pages at the
repository root so `data/*.json` and `assets/*` resolve.

## How the cart works

- Cart contents live in `localStorage` under `ut.cart.v1` as `{ id, color, qty }`
  pairs only. `color` is the colour ID from `data/products.json`, so the same
  product in two colours is two separate cart lines.
- On every render and at checkout the IDs are resolved against `data/products.json`.
  Prices always come from the catalog, never from storage or the DOM. Unknown IDs
  are dropped, quantities are clamped to 1–10, and sold-out items cannot be added.
- Products can define `colors` (`id`, `name`, `name_ar`, `hex`, `image`). Clicking a
  swatch in quick view swaps the photo, and the chosen colour is included in the
  WhatsApp order text.
- "Order on WhatsApp" formats the cart as a message and opens `wa.me/<number>`
  in a new tab. "Copy order" puts the same text on the clipboard as a fallback.
- Customer name, city and note are remembered locally in `ut.details` — they never
  leave the browser except inside the WhatsApp message the customer sends.

There is no server, no database and no customer data in this repository.

## Editing content

See **[OWNER-GUIDE.md](OWNER-GUIDE.md)**. Short version: sign in to Pages CMS
with the GitHub account that has write access, edit products or shop details,
and press save — the site redeploys in a minute or two.

## Design notes

- Fonts: Space Grotesk (display), Inter (body), IBM Plex Sans Arabic (Arabic).
- Accent: electric blue, tuned separately for light and dark surfaces.
- Category icons are inline SVG; product placeholders are dark SVG tiles so they
  sit consistently on both themes. Real photos should be WebP, ~900 px wide,
  quality ≤ 80, under ~250 KB each.
- Respects `prefers-reduced-motion` and `prefers-color-scheme`; keyboard focus,
  escape-to-close and focus return are handled in the drawer and quick view.
