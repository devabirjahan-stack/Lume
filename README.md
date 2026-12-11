# lumAc.

A small shop made with Next.js and Tailwind CSS. Plain JavaScript, no
TypeScript.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Files

```
app/
  layout.jsx             fonts and page title
  page.jsx               home page
  globals.css            a few base styles
  shop/women/page.jsx    women's collection page
components/
  home/                  homepage sections
  layout/                header, footer, announcement bar
  product/               product card
  shop/                  collection grid, filters and controls
  ui/                    shared small components
  icons/index.jsx        all SVG icons
data/
  home.jsx               homepage-only data
  products.js            shared product catalogue
  collection.js          collection page data
  site.jsx               header/footer data
hooks/
  useCountdown.js        sale countdown
public/images/           photos
```

Colours and spacing live in `tailwind.config.js`.
