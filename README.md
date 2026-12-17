# CuePop — Cinema QR Snack Ordering

Marketing website for **CuePop**, a seat-to-counter QR snack ordering and live interval queue SaaS built for Indian single-screen and multiplex cinemas.

## Pages
- `index.html` — Main landing page
- `privacy.html` — Draft Privacy Policy (pending legal review)
- `terms.html` — Draft Terms of Service (pending legal review)
- `refund.html` — Draft Refund Policy (pending legal review)

## Build & Local Preview
CSS is built using Tailwind CSS CLI (`input.css` + `tailwind.config.js` → `dist/styles.css`).

```bash
npm install
npm run build
```

For live watching while editing:

```bash
npm run watch
```

Open `index.html` in a browser or serve locally:

```bash
npx serve .
```

## Configuration & TODOs
Search for `TODO` across `index.html`, `privacy.html`, `terms.html`, and `refund.html` to fill in:
- `PRICING` object in `index.html` (Starter, Standard, Multiplex/Chain prices & fees)
- Pilot partner proof / testimonial (`#proof` in `index.html`)
- Support email (`cuepop.official@gmail.com`), response SLA, and support hours
- Custom 1200×630 `og-image.png` banner
- Legal review of `privacy.html`, `terms.html`, and `refund.html`
