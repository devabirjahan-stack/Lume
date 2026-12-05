# lumé.

A small shop homepage made with Next.js and Tailwind CSS. Plain JavaScript,
no TypeScript.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Files

```
app/
  layout.jsx     fonts and page title
  page.jsx       puts the sections on the page
  globals.css    a few base styles
components/
  home.jsx       all the homepage sections and icons
public/images/   photos
```

The homepage sections are `Header`, `Hero`, `CategoryGrid`, `BestSellers`,
`SaleBanner`, `BenefitsBar` and `Footer`. They all live in
`components/home.jsx` because they are small and only used on one page.

## Notes

- Colours and spacing are in `tailwind.config.js`.
- Product info is the `products` array near the top of `components/home.jsx`.
- The countdown in `SaleBanner` counts down to the end of the current month.
# Lume
