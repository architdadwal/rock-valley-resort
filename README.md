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

To deploy on Vercel, import this repository and use the Vite preset. The build command is `npm run build`, and the output directory is `dist`.

## Update booking contact

The WhatsApp number is configured near the top of `src/main.jsx`:

```js
const PHONE = '919602804676';
```

Replace it if the resort uses a different booking number. Prices currently display indicative starting rates: Family Suite ₹4,000/night onwards and Cottage Suite ₹4,500/night onwards. Confirm final tariffs, taxes and inclusions with the resort before publishing.
