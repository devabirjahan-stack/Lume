// Data that only the home page uses.

export const trustItems = [
  "Free shipping over $75",
  "30-day easy returns",
  "Carbon-neutral delivery",
  "Ethically made",
  "Pay in 4 interest-free",
];

export const reviewPhotos = [
  { image: "/images/category-home-living.png", bgClass: "bg-sand" },
  { image: "/images/category-apparel.png", bgClass: "bg-[#9E9589]" },
  { image: "/images/hero.png", bgClass: "bg-[#C2B29F]" },
];

// The four products shown in "Best sellers this week".
export const bestSellerIds = [
  "cloud-runner-sneaker",
  "mara-leather-tote",
  "halo-anc-headphones",
  "solo-classic-36mm",
];

export const bestSellerFilters = ["All", "Footwear", "Bags", "Audio", "Watches"];

export const benefits = [
  {
    title: "Free & fast shipping",
    body: "Complimentary delivery on orders over $75, in 2–4 business days.",
    icon: (
      <>
        <path d="M3 7h12v11H3z" />
        <path d="M15 11h4l3 4v3h-7" />
        <circle cx="7.5" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
      </>
    ),
  },
  {
    title: "30-day easy returns",
    body: "Changed your mind? Send it back free — no questions asked.",
    icon: (
      <>
        <path d="M3 12a9 9 0 1 0 2.6-6.4" />
        <path d="M3 4v5h5" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
  {
    title: "Secure checkout",
    body: "Apple Pay, Google Pay, cards and pay-in-4 — fully encrypted.",
    icon: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    title: "Real human support",
    body: "Chat with our stylists 7 days a week, 8am–10pm.",
    icon: (
      <>
        <path d="M3 13v-2a9 9 0 0 1 18 0v2" />
        <path d="M3 13h4v7H5a2 2 0 0 1-2-2z" />
        <path d="M21 13h-4v7h2a2 2 0 0 0 2-2z" />
      </>
    ),
  },
];
