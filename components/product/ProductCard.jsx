"use client";

import Image from "next/image";
import { useState } from "react";
import { HeartIcon, PlusIcon } from "../icons";
import ColorSwatches from "../ui/ColorSwatches";

// Builds a simple price string like "$129".
export function formatPrice(price) {
  return "$" + price;
}

function WishlistButton(props) {
  let label = "Save " + props.productName;
  let colorClass = "text-ink";
  if (props.isSaved) {
    label = "Remove " + props.productName + " from wishlist";
    colorClass = "text-sale";
  }

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={props.isSaved}
      onClick={props.onClick}
      className={
        "absolute right-3.5 top-3.5 grid h-9 w-9 place-items-center rounded-full bg-white shadow-sm transition-transform hover:scale-105 " +
        colorClass
      }
    >
      <HeartIcon filled={props.isSaved} />
    </button>
  );
}

function PriceTag(props) {
  const product = props.product;
  let shownPrice = product.price;
  let oldPrice = null;
  if (product.salePrice) {
    shownPrice = product.salePrice;
    oldPrice = product.price;
  }

  return (
    <p className="shrink-0 text-sm font-semibold">
      {oldPrice !== null && (
        <span className="mr-1.5 text-muted line-through">{formatPrice(oldPrice)}</span>
      )}
      {formatPrice(shownPrice)}
    </p>
  );
}

// One product card. Each card remembers its own colour and heart state.
export default function ProductCard(props) {
  const product = props.product;
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [isSaved, setIsSaved] = useState(false);

  return (
    <article>
      <div
        className={
          "group relative aspect-[4/5] overflow-hidden rounded-3xl " + (product.bgClass || "bg-sand")
        }
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes={props.imageSizes || "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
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

        <WishlistButton
          productName={product.name}
          isSaved={isSaved}
          onClick={function () {
            setIsSaved(!isSaved);
          }}
        />

        <button
          type="button"
          className="absolute bottom-3.5 left-3.5 flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100"
        >
          <PlusIcon /> Quick add
        </button>
      </div>

      <div className="mt-3.5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold">
            <a href="#" className="hover:underline">
              {product.name}
            </a>
          </h3>
          <PriceTag product={product} />
        </div>

        <div className="mt-1 flex items-center justify-between gap-2 text-xs">
          <p className="text-muted">
            {product.shortCategory || product.category} · {product.detail}
          </p>
          <p className="shrink-0 font-medium">
            <span className="mr-1.5" aria-hidden>
              ★
            </span>
            {product.rating} <span className="text-muted">({product.reviews})</span>
          </p>
        </div>

        <div className="mt-3">
          <ColorSwatches
            colors={product.colors}
            selected={[selectedColor]}
            onToggle={setSelectedColor}
            labelSuffix={"for " + product.name}
          />
        </div>
      </div>
    </article>
  );
}
