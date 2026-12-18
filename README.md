# The Rock Valley Resort — React Website

A mobile-first, single-page resort website built with React + Vite and plain CSS. Uses the supplied resort, room and swimming-pool photographs.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

Pushes to `main` automatically build and deploy the site to GitHub Pages:

https://architdadwal.github.io/rock-valley-resort/

To deploy manually, upload the contents of `dist/` to your hosting public folder (for Namecheap, usually `public_html`).

## Update booking contact

The WhatsApp number is configured near the top of `src/main.jsx`:

```js
const PHONE = '919602804676';
```

Replace it if the resort uses a different booking number. Prices currently display indicative starting rates: Family Suite ₹4,000/night onwards and Cottage Suite ₹4,500/night onwards. Confirm final tariffs, taxes and inclusions with the resort before publishing.
