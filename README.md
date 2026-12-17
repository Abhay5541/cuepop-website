# CuePop — Cinema QR Snack Ordering

Standalone 1-page marketing website for **CuePop**, a seat-to-counter QR snack ordering SaaS built for Indian single-screen and multiplex cinemas.

## Features
- **Zero build step**: Single static `index.html` using Tailwind CSS CDN and Google Fonts (`Inter` & `Oswald`).
- **Interactive Token Preview**: Live status toggle (`Paid`, `Preparing`, `Ready`) showing the customer pickup flow.
- **ROI Estimator**: Interactive slider calculator estimating extra monthly snack revenue based on screen count and daily footfall.
- **WhatsApp Demo Booking**: Pre-filled WhatsApp inquiry form for cinema owners to request a free pilot.
- **SEO & Accessibility**: Open Graph / Twitter Card meta tags, inline SVG favicon, skip-to-content link, keyboard focus states, and responsive layout for mobile (390px+) and desktop.

## Local Preview
Open `index.html` directly in any browser, or run a simple local static server:

```bash
npx serve .
```

## Configuration
- **WhatsApp Number**: Update `919361456423` inside `sendWhatsAppDemo()` in `index.html`.
- **Live Demo URL**: Update `https://pilot-ruddy-sigma.vercel.app/t/grand-cinema/s/1` in the navigation bar and hero CTA in `index.html`.
