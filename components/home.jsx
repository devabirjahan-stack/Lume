"use client";

// This file holds all the sections of the homepage.
// I kept them together because they are small and only used on this page.

import Image from "next/image";
import { useEffect, useState } from "react";

// ---------- small icon components ----------

function ArrowUpRightIcon(props) {
  const className = props.className || "h-4 w-4";
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path
        d="M4.5 11.5 11.5 4.5M11.5 4.5H5.5M11.5 4.5v6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowRightIcon(props) {
  const className = props.className || "h-4 w-4";
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowLeftIcon(props) {
  const className = props.className || "h-4 w-4";
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path
        d="M13 8H3M7 4 3 8l4 4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronDownIcon(props) {
  const className = props.className || "h-2 w-2.5";
  return (
    <svg viewBox="0 0 10 6" fill="none" aria-hidden className={className}>
      <path
        d="M1 1.5 5 5l4-3.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SparkleIcon(props) {
  const className = props.className || "h-2.5 w-2.5";
  return (
    <svg viewBox="0 0 10 10" fill="currentColor" aria-hidden className={className}>
      <path d="M5 0c.3 2.7 2.3 4.7 5 5-2.7.3-4.7 2.3-5 5-.3-2.7-2.3-4.7-5-5 2.7-.3 4.7-2.3 5-5Z" />
    </svg>
  );
}

function SearchIcon(props) {
  const className = props.className || "h-4 w-4";
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden className={className}>
      <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="m12.5 12.5 4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function UserIcon(props) {
  const className = props.className || "h-5 w-5";
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden className={className}>
      <circle cx="10" cy="6.5" r="3.2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M3.8 17c.7-3.4 3.1-5.2 6.2-5.2s5.5 1.8 6.2 5.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HeartIcon(props) {
  const className = props.className || "h-4 w-4";
  const filled = props.filled;
  let fillColor = "none";
  if (filled) {
    fillColor = "currentColor";
  }
  return (
    <svg viewBox="0 0 24 24" fill={fillColor} aria-hidden className={className}>
      <path
        d="M12 20.5s-7-4.5-9-9.2C1.4 7.6 4 4.5 7.5 4.5c2 0 3.6 1 4.5 2.5.9-1.5 2.5-2.5 4.5-2.5 3.5 0 6.1 3.1 4.5 6.8-2 4.7-9 9.2-9 9.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BagIcon(props) {
  const className = props.className || "h-5 w-5";
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden className={className}>
      <path
        d="M3.6 6.6h12.8l1 11.2H2.6l1-11.2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M7.2 9V5.6a2.8 2.8 0 0 1 5.6 0V9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MenuIcon(props) {
  const className = props.className || "h-5 w-5";
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden className={className}>
      <path
        d="M3 6h14M3 10h14M3 14h14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon(props) {
  const className = props.className || "h-5 w-5";
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden className={className}>
      <path
        d="M5 5l10 10M15 5 5 15"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ---------- page data ----------

const navLinks = [
  { label: "Shop", href: "#best-sellers", active: true },
  { label: "New in", href: "#categories" },
  { label: "Collections", href: "#categories", dropdown: true },
  { label: "Journal", href: "#benefits" },
  { label: "Sale", href: "#sale", sale: true },
];

const trustItems = [
  "Free shipping over $75",
  "30-day easy returns",
  "Carbon-neutral delivery",
  "Ethically made",
  "Pay in 4 interest-free",
];

const reviewPhotos = [
  { image: "/images/category-home-living.png", bgClass: "bg-sand" },
  { image: "/images/category-apparel.png", bgClass: "bg-[#9E9589]" },
  { image: "/images/hero.png", bgClass: "bg-[#C2B29F]" },
];

const products = [
  {
    name: "Cloud Runner Sneaker",
    category: "Footwear",
    detail: "3 colors",
    price: 129,
    rating: "4.9",
    reviews: 212,
    image: "/images/product-sneaker.png",
    badge: "Best seller",
    badgeClass: "bg-lime text-ink",
    colors: ["#F2EFE8", "#1C1C1A", "#C8B8A2"],
  },
  {
    name: "Mara Leather Tote",
    category: "Bags",
    detail: "2 colors",
    price: 189,
    salePrice: 151,
    rating: "4.8",
    reviews: 164,
    image: "/images/product-tote.png",
    badge: "-20%",
    badgeClass: "bg-sale text-white",
    colors: ["#F2EFE8", "#1C1C1A", "#C8B8A2"],
  },
  {
    name: "Halo ANC Headphones",
    category: "Audio",
    detail: "3 colors",
    price: 249,
    rating: "4.7",
    reviews: 389,
    image: "/images/product-headphones.png",
    badge: "New in",
    badgeClass: "bg-lime text-ink",
    colors: ["#F2EFE8", "#1C1C1A", "#C8B8A2"],
  },
  {
    name: "Sōlo Classic 36mm",
    category: "Watches",
    detail: "4 straps",
    price: 159,
    rating: "4.9",
    reviews: 96,
    image: "/images/product-watch.png",
    colors: ["#F2EFE8", "#1C1C1A", "#C8B8A2"],
  },
];

const filterButtons = ["All", "Footwear", "Bags", "Audio", "Watches"];

const benefits = [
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

const footerLinkGroups = [
  {
    heading: "Shop",
    links: [
      "New arrivals",
      "Apparel",
      "Accessories",
      "Home & Living",
      "Gift cards",
      "Sale",
    ],
  },
  {
    heading: "Help",
    links: [
      "Order tracking",
      "Shipping & delivery",
      "Returns & exchanges",
      "Size guide",
      "FAQ",
    ],
  },
  {
    heading: "Company",
    links: ["About lumé", "Sustainability", "Journal", "Careers", "Contact"],
  },
];

const socialLinks = [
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

const paymentMethods = ["VISA", "Mastercard", "Amex", "Apple Pay", "G Pay", "PayPal"];

// ---------- header ----------

// Builds the class name for one desktop nav link.
// The active link is dark, the sale link is red, the rest are normal.
function getNavLinkClass(link) {
  const basicStyle =
    "flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors";

  if (link.active) {
    return basicStyle + " bg-ink text-white";
  }
  if (link.sale) {
    return basicStyle + " text-sale hover:bg-black/5";
  }
  return basicStyle + " text-ink hover:bg-black/5";
}

// The top bar and navigation. It also handles the mobile menu.
export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Opens and closes the small screen menu.
  function handleMenuClick() {
    if (isMenuOpen) {
      setIsMenuOpen(false);
    } else {
      setIsMenuOpen(true);
    }
  }

  // Closes the menu after the user picks a link.
  function handleMenuLinkClick() {
    setIsMenuOpen(false);
  }

  let menuLabel = "Open menu";
  if (isMenuOpen) {
    menuLabel = "Close menu";
  }

  return (
    <header className="w-full bg-cream">
      <div className="bg-ink text-white">
        <div className="mx-auto flex h-9 max-w-page items-center justify-between px-4 text-xs font-medium sm:px-8 lg:px-16">
          <span className="hidden sm:inline">EN · USD $</span>

          <p className="mx-auto flex items-center gap-2 sm:mx-0">
            <SparkleIcon className="h-2.5 w-2.5 text-lime" />
            <span>Free shipping over $75 — The Linen Edit is here</span>
            <SparkleIcon className="h-2.5 w-2.5 text-lime" />
          </p>

          <div className="hidden items-center gap-3 sm:flex">
            <a href="#benefits" className="hover:underline">
              Track order
            </a>
            <span aria-hidden>·</span>
            <a href="#benefits" className="hover:underline">
              Help
            </a>
          </div>
        </div>
      </div>

      <nav className="mx-auto flex max-w-page items-center justify-between gap-4 px-4 py-5 sm:px-8 lg:px-16">
        <a href="/" className="font-serif text-4xl tracking-tight text-ink">
          lumé.
        </a>

        <ul className="hidden items-center gap-1 rounded-full bg-white p-1.5 shadow-sm lg:flex">
          {navLinks.map(function (link) {
            return (
              <li key={link.label}>
                <a href={link.href} className={getNavLinkClass(link)}>
                  {link.label}
                  {link.dropdown && <ChevronDownIcon />}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <label className="hidden h-11 w-56 items-center gap-2 rounded-full border border-line bg-white px-4 xl:flex">
            <SearchIcon className="h-4 w-4 shrink-0 text-muted" />
            <span className="sr-only">Search products</span>
            <input
              type="search"
              placeholder="Search products…"
              className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
            />
          </label>

          <a
            href="#benefits"
            aria-label="Account"
            className="hidden h-11 w-11 items-center justify-center rounded-full bg-white transition-transform hover:scale-105 sm:flex"
          >
            <UserIcon />
          </a>

          <a
            href="#best-sellers"
            aria-label="Wishlist"
            className="hidden h-11 w-11 items-center justify-center rounded-full bg-white transition-transform hover:scale-105 sm:flex"
          >
            <HeartIcon className="h-5 w-5" />
          </a>

          <a
            href="#best-sellers"
            aria-label="Cart, 2 items"
            className="relative flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white transition-transform hover:scale-105"
          >
            <BagIcon />
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-lime text-xs font-semibold text-ink">
              2
            </span>
          </a>

          <button
            type="button"
            aria-label={menuLabel}
            aria-expanded={isMenuOpen}
            onClick={handleMenuClick}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white lg:hidden"
          >
            {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="border-t border-line bg-cream px-4 pb-6 sm:px-8 lg:hidden">
          <ul className="flex flex-col py-2">
            {navLinks.map(function (link) {
              let linkColor = "text-ink";
              if (link.sale) {
                linkColor = "text-sale";
              }

              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={handleMenuLinkClick}
                    className={
                      "flex items-center justify-between py-3 text-base font-medium " +
                      linkColor
                    }
                  >
                    {link.label}
                    {link.dropdown && <ChevronDownIcon className="h-2.5 w-3" />}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-2 flex items-center gap-3 border-t border-line pt-5 text-sm">
            <a href="#benefits" className="flex items-center gap-2 text-muted">
              <UserIcon className="h-4 w-4" /> Account
            </a>
            <a href="#best-sellers" className="flex items-center gap-2 text-muted">
              <HeartIcon className="h-4 w-4" /> Wishlist
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

// ---------- hero ----------

// The big intro block with the headline, photos and the green trust strip.
export function Hero() {
  return (
    <section className="bg-cream">
      <div className="mx-auto w-full max-w-page px-4 pb-8 pt-4 sm:px-8 lg:px-16">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-[28px] bg-white p-8 sm:p-12 lg:p-14">
            <div>
              <p className="inline-flex items-center gap-2.5 rounded-full bg-cream py-1.5 pl-2 pr-4">
                <span className="rounded-full bg-lime px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider">
                  New
                </span>
                <span className="text-[12px] font-medium text-ink/80">
                  Spring / Summer &apos;26 Collection
                </span>
              </p>

              <h1 className="mt-8 font-serif text-[48px] leading-[0.98] tracking-[-0.02em] sm:text-[68px] lg:text-[80px]">
                Quiet luxury,
                <br />
                <em className="italic">everyday</em> wear.
              </h1>

              <p className="mt-6 max-w-[26rem] text-[15px] leading-[1.6] text-muted sm:text-base">
                Thoughtfully made essentials in natural fabrics — designed to
                last, priced to live in. Free returns for 30 days.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#best-sellers"
                  className="group inline-flex items-center gap-3.5 rounded-full bg-ink py-2 pl-6 pr-2 text-sm font-medium text-white transition-colors hover:bg-ink/90"
                >
                  Shop the collection
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-lime text-ink transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    <ArrowUpRightIcon />
                  </span>
                </a>

                <a
                  href="#categories"
                  className="inline-flex items-center rounded-full border border-ink/15 bg-white px-6 py-3.5 text-sm font-medium transition-colors hover:border-ink/40"
                >
                  Explore lookbook
                </a>
              </div>
            </div>

            <div className="mt-12 flex items-center gap-3.5 pt-4">
              <div className="flex -space-x-2.5">
                {reviewPhotos.map(function (photo) {
                  return (
                    <span
                      key={photo.image}
                      className={
                        "relative block h-9 w-9 overflow-hidden rounded-full border-2 border-white " +
                        photo.bgClass
                      }
                    >
                      <Image
                        src={photo.image}
                        alt=""
                        fill
                        sizes="36px"
                        className="object-cover"
                      />
                    </span>
                  );
                })}
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-[12px] font-semibold">
                  <span className="tracking-tight" aria-hidden>
                    ★★★★★
                  </span>
                  <span>4.9/5</span>
                </p>
                <p className="text-[12px] text-muted">
                  Loved by 20,000+ customers
                </p>
              </div>
            </div>
          </div>

          <div className="relative min-h-[460px] overflow-hidden rounded-[28px] bg-sand lg:min-h-[600px]">
            <Image
              src="/images/hero.png"
              alt="Model wearing a neutral linen blazer and wide-leg trousers"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />

            <div className="absolute right-6 top-6 rounded-2xl bg-lime px-5 py-3.5 text-ink shadow-sm">
              <p className="font-serif text-[32px] leading-none tracking-tight">
                -30%
              </p>
              <p className="mt-1 text-[11px] font-medium text-ink/80">
                on linen essentials
              </p>
            </div>

            <a
              href="#best-sellers"
              className="group absolute bottom-6 left-6 flex items-center gap-3.5 rounded-2xl bg-white p-2.5 pr-4 shadow-[0_18px_40px_-20px_rgba(17,17,17,0.35)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span className="relative block h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-sand">
                <Image
                  src="/images/product-tote.png"
                  alt="Mara leather tote"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </span>

              <span className="block">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Featured
                </span>
                <span className="mt-0.5 block text-sm font-semibold leading-tight">
                  Mara Leather Tote
                </span>
                <span className="mt-0.5 block text-[12px] font-medium text-muted">
                  $189.00
                </span>
              </span>

              <span className="ml-2 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <ArrowUpRightIcon />
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="bg-lime py-3.5 text-ink">
        <ul className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-4 px-4 text-[13px] font-medium sm:px-8 lg:px-16">
          {trustItems.map(function (item, index) {
            const isLastItem = index === trustItems.length - 1;

            return (
              <li key={item} className="flex items-center gap-6">
                {item}
                {!isLastItem && (
                  <span aria-hidden className="hidden text-[10px] lg:inline">
                    ✦
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

// ---------- category grid ----------

// One picture card that links to a category.
function CategoryCard(props) {
  const extraClass = props.className || "";

  return (
    <a
      href="#best-sellers"
      className={
        "group relative block min-h-[440px] overflow-hidden rounded-3xl bg-sand " +
        extraClass
      }
    >
      <Image
        src={props.image}
        alt={props.name}
        fill
        sizes="(min-width: 1024px) 33vw, 100vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />

      <span className="absolute bottom-5 left-5 inline-flex items-center gap-4 rounded-full bg-white py-2 pl-5 pr-2 shadow-sm">
        <span>
          <span className="block text-sm font-semibold">{props.name}</span>
          <span className="block text-xs text-muted">{props.count}</span>
        </span>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-lime">
          <ArrowUpRightIcon />
        </span>
      </span>
    </a>
  );
}

// The "Shop by category" area with the three photos and two small promo cards.
export function CategoryGrid() {
  return (
    <section id="categories" className="bg-cream">
      <div className="mx-auto max-w-page px-4 py-16 sm:px-8 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-muted">
              Browse
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl">
              Shop by <em className="italic">category</em>
            </h2>
          </div>

          <a
            href="#best-sellers"
            className="group inline-flex items-center gap-3 rounded-full bg-white py-2 pl-5 pr-2 text-sm font-medium shadow-sm"
          >
            View all categories
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-lime transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              <ArrowUpRightIcon />
            </span>
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <CategoryCard
            name="Apparel"
            count="340+ products"
            image="/images/category-apparel.png"
            className="min-h-[460px] lg:min-h-[520px]"
          />

          <div className="flex flex-col gap-5">
            <CategoryCard
              name="Accessories"
              count="180+ products"
              image="/images/category-accessories.png"
              className="min-h-[240px] flex-1"
            />

            <div className="grid flex-1 grid-cols-2 gap-5">
              <a
                href="#best-sellers"
                className="group flex min-h-[240px] flex-col justify-between rounded-3xl p-6 bg-lime text-ink"
              >
                <span>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink/70">
                    Just landed
                  </span>
                  <span className="mt-2 block font-serif text-3xl leading-tight">
                    New
                    <br />
                    arrivals
                  </span>
                </span>

                <span className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium">120 new styles</span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 bg-ink text-lime">
                    <ArrowUpRightIcon />
                  </span>
                </span>
              </a>

              <a
                href="#best-sellers"
                className="group flex min-h-[240px] flex-col justify-between rounded-3xl p-6 bg-ink text-white"
              >
                <span>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-white/60">
                    The perfect gift
                  </span>
                  <span className="mt-2 block font-serif text-3xl leading-tight">
                    Gift
                    <br />
                    cards
                  </span>
                </span>

                <span className="flex items-center justify-between gap-2">
                  <span className="text-xs text-white/80">From $25</span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 bg-lime text-ink">
                    <ArrowUpRightIcon />
                  </span>
                </span>
              </a>
            </div>
          </div>

          <CategoryCard
            name="Home & Living"
            count="95+ products"
            image="/images/category-home-living.png"
            className="min-h-[460px] md:col-span-2 lg:col-span-1 lg:min-h-[520px]"
          />
        </div>
      </div>
    </section>
  );
}

// ---------- best sellers ----------

// Builds a simple price string like "$129".
function formatPrice(price) {
  return "$" + price;
}

// One product card. Each card remembers its own colour and heart state.
function ProductCard(props) {
  const product = props.product;
  const [selectedColor, setSelectedColor] = useState(0);
  const [isSaved, setIsSaved] = useState(false);

  // Toggles the heart on this card.
  function handleSaveClick() {
    if (isSaved) {
      setIsSaved(false);
    } else {
      setIsSaved(true);
    }
  }

  // Remembers which colour dot was clicked.
  function handleColorClick(colorIndex) {
    setSelectedColor(colorIndex);
  }

  let heartClass = "text-ink";
  if (isSaved) {
    heartClass = "text-sale";
  }

  let savedLabel = "Save " + product.name;
  if (isSaved) {
    savedLabel = "Remove " + product.name + " from wishlist";
  }

  // Work out which price to show, and whether to show the old price.
  let shownPrice = product.price;
  let oldPrice = null;
  if (product.salePrice) {
    shownPrice = product.salePrice;
    oldPrice = product.price;
  }

  return (
    <article>
      <div className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-sand">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {product.badge && (
          <span
            className={
              "absolute left-3.5 top-3.5 rounded-full px-3 py-1 text-xs font-medium " +
              product.badgeClass
            }
          >
            {product.badge}
          </span>
        )}

        <button
          type="button"
          aria-label={savedLabel}
          aria-pressed={isSaved}
          onClick={handleSaveClick}
          className={
            "absolute right-3.5 top-3.5 grid h-9 w-9 place-items-center rounded-full bg-white shadow-sm transition-transform hover:scale-105 " +
            heartClass
          }
        >
          <HeartIcon filled={isSaved} />
        </button>

        <button
          type="button"
          className="absolute bottom-3.5 left-3.5 rounded-full bg-ink px-4 py-2 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100"
        >
          + Quick add
        </button>
      </div>

      <div className="mt-3.5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold">
            <a href="#" className="hover:underline">
              {product.name}
            </a>
          </h3>
          <p className="shrink-0 text-sm font-semibold">
            {oldPrice !== null && (
              <span className="mr-1.5 text-muted line-through">
                {formatPrice(oldPrice)}
              </span>
            )}
            {formatPrice(shownPrice)}
          </p>
        </div>

        <div className="mt-1 flex items-center justify-between gap-2 text-xs">
          <p className="text-muted">
            {product.category} · {product.detail}
          </p>
          <p className="shrink-0 font-medium">
            <span className="mr-1.5" aria-hidden>
              ★
            </span>
            {product.rating} <span className="text-muted">({product.reviews})</span>
          </p>
        </div>

        <div className="mt-3 flex items-center gap-2">
          {product.colors.map(function (color, index) {
            let swatchClass =
              "h-4 w-4 rounded-full border border-ink/15 hover:scale-110";
            if (selectedColor === index) {
              swatchClass =
                "h-4 w-4 rounded-full border border-ink/15 ring-1 ring-ink ring-offset-2 ring-offset-cream";
            }

            return (
              <button
                key={color}
                type="button"
                aria-label={
                  "Color " +
                  (index + 1) +
                  " of " +
                  product.colors.length +
                  " for " +
                  product.name
                }
                aria-pressed={selectedColor === index}
                onClick={function () {
                  handleColorClick(index);
                }}
                style={{ backgroundColor: color }}
                className={swatchClass}
              />
            );
          })}
        </div>
      </div>
    </article>
  );
}

// Returns only the products that match the picked filter.
function getFilteredProducts(filterName) {
  if (filterName === "All") {
    return products;
  }

  const matches = [];
  for (let i = 0; i < products.length; i++) {
    if (products[i].category === filterName) {
      matches.push(products[i]);
    }
  }
  return matches;
}

// The product grid with the filter buttons and arrows.
export function BestSellers() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleProducts = getFilteredProducts(activeFilter);

  // Moves the filter one step left or right, wrapping around at the ends.
  function handleArrowClick(step) {
    let currentIndex = filterButtons.indexOf(activeFilter);
    let nextIndex = currentIndex + step;

    if (nextIndex >= filterButtons.length) {
      nextIndex = 0;
    }
    if (nextIndex < 0) {
      nextIndex = filterButtons.length - 1;
    }

    setActiveFilter(filterButtons[nextIndex]);
  }

  return (
    <section id="best-sellers" className="bg-cream">
      <div className="mx-auto max-w-page px-4 py-16 sm:px-8 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-muted">
              Curated for you
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl">
              Best sellers <em className="italic">this week</em>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {filterButtons.map(function (option) {
              let buttonClass =
                "rounded-full px-4 py-2 text-sm font-medium transition-colors bg-white hover:bg-black/5";
              if (activeFilter === option) {
                buttonClass =
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors bg-ink text-white";
              }

              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={activeFilter === option}
                  onClick={function () {
                    setActiveFilter(option);
                  }}
                  className={buttonClass}
                >
                  {option}
                </button>
              );
            })}

            <div className="ml-2 flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous category"
                onClick={function () {
                  handleArrowClick(-1);
                }}
                className="grid h-10 w-10 place-items-center rounded-full bg-white hover:bg-black/5"
              >
                <ArrowLeftIcon />
              </button>
              <button
                type="button"
                aria-label="Next category"
                onClick={function () {
                  handleArrowClick(1);
                }}
                className="grid h-10 w-10 place-items-center rounded-full bg-ink text-lime hover:bg-ink/90"
              >
                <ArrowRightIcon />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map(function (product) {
            return <ProductCard key={product.name} product={product} />;
          })}
        </div>
      </div>
    </section>
  );
}

// ---------- sale banner ----------

// Adds a zero in front of small numbers so they always have two digits.
function twoDigits(number) {
  if (number < 10) {
    return "0" + number;
  }
  return "" + number;
}

// The dark sale banner with the live countdown.
export function SaleBanner() {
  const [countdown, setCountdown] = useState(null);

  // Starts a timer that updates the countdown every second.
  useEffect(function () {
    function updateCountdown() {
      const now = new Date();
      const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

      let millisecondsLeft = endOfMonth.getTime() - Date.now();
      if (millisecondsLeft < 0) {
        millisecondsLeft = 0;
      }

      const totalSeconds = Math.floor(millisecondsLeft / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      setCountdown({
        days: twoDigits(days),
        hours: twoDigits(hours),
        minutes: twoDigits(minutes),
        seconds: twoDigits(seconds),
      });
    }

    updateCountdown();
    const timerId = setInterval(updateCountdown, 1000);

    // Stop the timer when the banner is removed from the page.
    return function () {
      clearInterval(timerId);
    };
  }, []);

  let daysText = "--";
  let hoursText = "--";
  let minutesText = "--";
  let secondsText = "--";
  if (countdown) {
    daysText = countdown.days;
    hoursText = countdown.hours;
    minutesText = countdown.minutes;
    secondsText = countdown.seconds;
  }

  return (
    <section id="sale" className="bg-cream">
      <div className="mx-auto max-w-page px-4 py-6 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl bg-ink text-white lg:grid-cols-2">
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
            <p className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.15em] text-lime">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              Limited time offer
            </p>

            <h2 className="mt-6 font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl">
              Summer sale —
              <br />
              <em className="italic">up to 30% off</em>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/70">
              Our biggest markdowns of the season on accessories, bags and linen
              essentials. While stocks last.
            </p>

            <div className="mt-6 grid max-w-[300px] grid-cols-4 gap-2">
              <div className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.06] px-2 py-3">
                <span className="font-serif text-2xl leading-none tabular-nums">
                  {daysText}
                </span>
                <span className="mt-2 text-[10px] text-white/60">Days</span>
              </div>

              <div className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.06] px-2 py-3">
                <span className="font-serif text-2xl leading-none tabular-nums">
                  {hoursText}
                </span>
                <span className="mt-2 text-[10px] text-white/60">Hours</span>
              </div>

              <div className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.06] px-2 py-3">
                <span className="font-serif text-2xl leading-none tabular-nums">
                  {minutesText}
                </span>
                <span className="mt-2 text-[10px] text-white/60">Mins</span>
              </div>

              <div className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.06] px-2 py-3">
                <span className="font-serif text-2xl leading-none tabular-nums">
                  {secondsText}
                </span>
                <span className="mt-2 text-[10px] text-white/60">Secs</span>
              </div>
            </div>

            <a
              href="#best-sellers"
              className="mt-6 inline-flex w-fit items-center gap-3 rounded-full bg-lime py-2 pl-5 pr-2 text-xs font-medium text-ink transition-colors hover:bg-[#E0FF82]"
            >
              Shop the sale
              <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-lime">
                <ArrowRightIcon />
              </span>
            </a>
          </div>

          <div className="relative min-h-[340px] sm:min-h-[420px] lg:min-h-[480px]">
            <Image
              src="/images/category-accessories.png"
              alt="Accessories from the summer sale"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- benefits ----------

// Four small white cards about shipping, returns, checkout and support.
export function BenefitsBar() {
  return (
    <section id="benefits" className="bg-cream">
      <div className="mx-auto max-w-page px-4 pb-16 sm:px-8 lg:px-16">
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(function (benefit) {
            return (
              <li
                key={benefit.title}
                className="rounded-2xl border border-line/70 bg-white px-5 py-5"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-lime text-ink">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden
                  >
                    {benefit.icon}
                  </svg>
                </span>

                <h2 className="mt-3 text-sm font-semibold">{benefit.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {benefit.body}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

// ---------- footer ----------

// The newsletter box, link columns, payments and the big wordmark.
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="overflow-hidden rounded-t-3xl bg-ink text-cream">
      <div className="mx-auto max-w-page px-5 sm:px-8 lg:px-16">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 py-12 lg:flex-row lg:items-center lg:py-14">
          <div>
            <h2 className="font-serif text-4xl leading-[1.08] tracking-tight sm:text-5xl">
              Join the lumé club,
              <br />
              <em className="italic">get 15% off.</em>
            </h2>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-white/60">
              Early access to drops, members-only sales and styling notes. No
              spam, ever.
            </p>
          </div>

          <div className="w-full lg:max-w-[370px]">
            <form className="flex items-center rounded-full border border-white/10 bg-white/10 p-1">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="Enter your email address"
                className="min-w-0 flex-1 bg-transparent px-4 py-2 text-xs text-white outline-none placeholder:text-white/60"
              />
              <button
                type="submit"
                className="flex shrink-0 items-center gap-2 rounded-full bg-lime py-2 pl-4 pr-2 text-xs font-medium text-ink transition-opacity hover:opacity-90"
              >
                Subscribe
                <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-lime">
                  <ArrowUpRightIcon className="h-3 w-3" />
                </span>
              </button>
            </form>

            <p className="mt-2 text-[11px] text-white/60">
              By subscribing you agree to our{" "}
              <a href="#" className="underline">
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-9 border-b border-white/10 py-10 sm:grid-cols-3 lg:grid-cols-5">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <a href="/" className="font-serif text-2xl tracking-tight">
              lumé.
            </a>
            <p className="mt-3 max-w-[220px] text-[11px] leading-6 text-white/60">
              Considered essentials for modern living. Designed in Copenhagen,
              made responsibly.
            </p>

            <div className="mt-4 flex gap-2">
              {socialLinks.map(function (social) {
                return (
                  <a
                    key={social.name}
                    href="#"
                    aria-label={social.name}
                    className="grid h-8 w-8 place-items-center rounded-full border border-white/15 transition-colors hover:bg-lime hover:text-ink"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                      aria-hidden
                    >
                      {social.path}
                    </svg>
                  </a>
                );
              })}
            </div>
          </div>

          {footerLinkGroups.map(function (group) {
            return (
              <nav key={group.heading} aria-label={group.heading}>
                <h3 className="mb-4 text-[11px] font-medium uppercase tracking-[0.12em] text-white/60">
                  {group.heading}
                </h3>
                <ul className="space-y-2.5">
                  {group.links.map(function (link) {
                    return (
                      <li key={link}>
                        <a
                          href="#"
                          className="text-xs text-white/75 transition-colors hover:text-lime"
                        >
                          {link}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            );
          })}

          <div>
            <h3 className="mb-4 text-[11px] font-medium uppercase tracking-[0.12em] text-white/60">
              Get in touch
            </h3>
            <a
              href="mailto:hello@lume.store"
              className="text-xs font-medium hover:text-lime"
            >
              hello@lume.store
            </a>
            <p className="mt-2 text-xs text-white/75">+1 (555) 014-2026</p>
            <p className="mt-2 text-[11px] leading-relaxed text-white/60">
              Mon–Sun, 8am–10pm
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 py-7 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] text-white/60">
            <span>© {currentYear} lumé Studio. All rights reserved.</span>
            <a href="#" className="hover:text-white">
              Privacy
            </a>
            <a href="#" className="hover:text-white">
              Terms
            </a>
            <a href="#" className="hover:text-white">
              Cookies
            </a>
          </div>

          <ul className="flex flex-wrap gap-1.5">
            {paymentMethods.map(function (payment) {
              return (
                <li
                  key={payment}
                  className="rounded-md bg-white/10 px-2.5 py-1 text-[10px] font-medium text-white/70"
                >
                  {payment}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex items-center justify-center gap-4 pb-10 pt-2">
          <SparkleIcon className="h-3 w-3 text-lime" />
          <Image
            src="/images/wordmark.png"
            alt="lumé"
            width={240}
            height={90}
            sizes="(min-width: 640px) 240px, 160px"
            className="h-auto w-[160px] sm:w-[240px]"
          />
          <SparkleIcon className="h-3 w-3 text-lime" />
        </div>
      </div>
    </footer>
  );
}
