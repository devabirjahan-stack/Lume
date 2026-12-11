// Shared data used by the header and footer on every page.
// Which nav link is highlighted is decided by each page
// (it passes activeLink to <Header />), not stored here.

export const announcement = "Free shipping over $75 — The Linen Edit is here";

export const navLinks = [
  { label: "Shop", href: "/shop/women" },
  { label: "New in", href: "/#categories" },
  { label: "Collections", href: "/#categories", dropdown: true },
  { label: "Journal", href: "/#benefits" },
  { label: "Sale", href: "/#sale", sale: true },
];

export const footerLinkGroups = [
  {
    heading: "Shop",
    links: ["New arrivals", "Apparel", "Accessories", "Home & Living", "Gift cards", "Sale"],
  },
  {
    heading: "Help",
    links: ["Order tracking", "Shipping & delivery", "Returns & exchanges", "Size guide", "FAQ"],
  },
  {
    heading: "Company",
    links: ["About lumé", "Sustainability", "Journal", "Careers", "Contact"],
  },
];

export const contactInfo = {
  email: "hello@lume.store",
  phone: "+1 (555) 014-2026",
  hours: "Mon–Sun, 8am–10pm",
};

export const socialLinks = [
  {
    name: "Instagram",
    path: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
  },
  {
    name: "TikTok",
    path: <path d="M14 3v11a4 4 0 1 1-4-4" />,
  },
  {
    name: "Pinterest",
    path: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m10 16 2-9c4-1 5 3 2 5-1 1-2 1-3 0" />
      </>
    ),
  },
  {
    name: "YouTube",
    path: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <path d="m10 9 5 3-5 3z" />
      </>
    ),
  },
];

export const paymentMethods = ["VISA", "Mastercard", "Amex", "Apple Pay", "G Pay", "PayPal"];
