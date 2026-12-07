# PRIMELENS — working storefront

Live: https://edreszz.github.io/UI-Design---Edris-Ocampo/

A zero-dependency, multi-page build of the PRIMELENS camera store. No framework, no `npm install`: plain HTML, one CSS design system and one JS file.

## Run it

```bash
cd site
node server.js            # http://localhost:4173
PORT=8080 node server.js  # different port
```

The server binds all interfaces, so anyone on your network can open `http://<your-ip>:4173`.

## Pages (every link resolves)

| File | Purpose |
| --- | --- |
| `index.html` | Product detail page — parametric via `?id=` (default: Sony Alpha 7 IV) |
| `shop.html` | Collection with category tabs + sorting (`?cat=`, `?sort=`) |
| `photography.html` | Journal / reader gallery |
| `about.html` | Brand story, values, team |
| `contact.html` | Contact form + studio info |
| `support.html` | Shipping, returns, warranty, spec sheets, FAQs |
| `cart.html` | Cart with quantities, promo code, totals |
| `account.html` | Sign-in state (demo) |
| `legal.html` | Privacy, terms, accessibility |

## Design system

- `assets/style.css` — tokens first (`--bg`, `--surface`, `--text`, `--muted`, `--accent`, `--border`, `--success`, radii, shadows), then components, then breakpoints at 1180 / 980 / 620px.
- Themes: `[data-theme="dark"]` swaps the token set; accents live in `[data-accent="cobalt|forest|plum|slate"]`.
- `assets/app.js` — data (`PRODUCTS`, `REVIEWS`), state (cart / wishlist / theme / accent in `localStorage`), chrome (header, footer, drawers), and per-page init.

## Interactions

Sticky header · gallery thumbnails with fade + keyboard arrows · hover zoom and click-to-zoom lightbox · 360° cycling · wishlist (panel + count) · kit and finish selection · quantity stepper · add to cart with toast, counter and drawer · cart page with quantity and remove · promo code (`PRIMELENS10`) · accordions for specs, support and FAQ · review "helpful" votes and reveal-more · search overlay (`/` to focus) · newsletter and contact validation · dark mode · five accent palettes · back-to-top · chat widget with canned replies · mobile drawer menu.

## Accessibility

Semantic landmarks, real labels (not placeholder-only), `aria-current` navigation, `aria-pressed`/`aria-expanded` on toggles, visible focus rings, alt text on imagery, and `prefers-reduced-motion` support.

## Images

`site/images/` holds the studio product shots as `Image_01.png` … `Image_11.png` plus the review avatar `owner.jpg`. Numbering follows the original generation order: `Image_01` side profile, `Image_02` top, `Image_03` back, `Image_04` hero three-quarter, `Image_05`–`07` unused portraits, `Image_08` 24-70mm lens, `Image_09` tripod, `Image_10` ND filters, `Image_11` backpack.

## Upload to GitHub + publish with Pages

The whole folder is a ready static site, so GitHub Pages can serve it with no build step.

```bash
cd site
git init -b main
git add .
git commit -m "PRIMELENS storefront — HTML, CSS, JS"
git remote add origin https://github.com/<your-user>/<your-repo>.git
git push -u origin main
```

Then on GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
The site appears at `https://<your-user>.github.io/<your-repo>/` within a minute or two.

Notes:

- Upload the **contents** of `site/` (or run the commands above inside it) so `index.html` sits at the repository root — Pages looks for it there.
- `server.js` and `package.json` are only for local development; Pages ignores them.
- All links and image paths are relative, so the site works from a subpath like `/<your-repo>/`.
- Fonts load from Google Fonts; everything else is local, so no build or API keys are needed.
