// Data for the Women's collection page (from the design screenshot).

export const collectionInfo = {
  title: "Women's",
  titleItalic: "collection",
  totalProducts: 248,
  subtitle: "Natural fabrics, made to last",
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop/women" },
    { label: "Women" },
  ],
};

// Order of the products in the grid.
export const collectionProductIds = [
  "isla-linen-shirt",
  "fjord-chunky-knit",
  "mara-leather-tote",
  "cloud-runner-sneaker",
  "riva-cat-eye-shades",
  "solo-classic-36mm",
  "halo-anc-headphones",
  "terra-speckled-vase",
];

export const categoryTabs = [
  "All",
  "Apparel",
  "Bags",
  "Footwear",
  "Accessories",
  "Audio",
  "Watches",
  "Home & Living",
];

export const sidebarCategories = [
  { label: "Apparel", count: 112 },
  { label: "Bags", count: 34 },
  { label: "Footwear", count: 28 },
  { label: "Accessories", count: 46 },
  { label: "Home & Living", count: 28 },
];

export const sizeOptions = ["XS", "S", "M", "L", "XL"];

export const colorOptions = [
  { name: "Cream", hex: "#F2EFE8" },
  { name: "Black", hex: "#1C1C1A" },
  { name: "Clay", hex: "#D8C3A5" },
  { name: "Brown", hex: "#8B5A3C" },
  { name: "Sage", hex: "#9DB38F" },
  { name: "Sky", hex: "#A9C3DE" },
];

export const sortOptions = ["Featured", "Newest", "Price: low to high", "Price: high to low", "Top rated"];

export const priceLimits = { min: 0, max: 300 };

// What the filters look like when the page first loads (matches the design).
export const initialFilters = {
  categories: ["Apparel"],
  price: { min: 50, max: 250 },
  sizes: ["M"],
  colors: ["Clay"],
  inStockOnly: true,
};

export const editorialCard = {
  eyebrow: "Style guide",
  title: "The Linen Edit:",
  titleItalic: "5 ways to wear it",
  cta: "Read the story",
  href: "/#benefits",
  image: "/images/category-apparel.png",
};
