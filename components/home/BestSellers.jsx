"use client";

import { useState } from "react";
import ProductCard from "../product/ProductCard";
import SectionHeading from "../ui/SectionHeading";
import PillTabs from "../ui/PillTabs";
import { ArrowLeftIcon, ArrowRightIcon } from "../icons";
import { getProductsByIds, filterByCategory } from "../../data/products";
import { bestSellerIds, bestSellerFilters } from "../../data/home";

const bestSellers = getProductsByIds(bestSellerIds);

// The two round arrow buttons that step through the filters.
function FilterArrows(props) {
  return (
    <div className="ml-2 flex items-center gap-2">
      <button
        type="button"
        aria-label="Previous category"
        onClick={function () {
          props.onStep(-1);
        }}
        className="grid h-10 w-10 place-items-center rounded-full bg-white hover:bg-black/5"
      >
        <ArrowLeftIcon />
      </button>
      <button
        type="button"
        aria-label="Next category"
        onClick={function () {
          props.onStep(1);
        }}
        className="grid h-10 w-10 place-items-center rounded-full bg-ink text-lime hover:bg-ink/90"
      >
        <ArrowRightIcon />
      </button>
    </div>
  );
}

// The product grid with the filter buttons and arrows.
export default function BestSellers() {
  const [activeFilter, setActiveFilter] = useState("All");
  const visibleProducts = filterByCategory(bestSellers, activeFilter);

  // Moves the filter one step left or right, wrapping around at the ends.
  function handleStep(step) {
    const count = bestSellerFilters.length;
    const currentIndex = bestSellerFilters.indexOf(activeFilter);
    const nextIndex = (currentIndex + step + count) % count;
    setActiveFilter(bestSellerFilters[nextIndex]);
  }

  return (
    <section id="best-sellers" className="bg-cream">
      <div className="mx-auto max-w-page px-4 py-16 sm:px-8 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Curated for you" title="Best sellers" italic="this week" />

          <div className="flex flex-wrap items-center gap-2">
            <PillTabs options={bestSellerFilters} active={activeFilter} onChange={setActiveFilter} />
            <FilterArrows onStep={handleStep} />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map(function (product) {
            return <ProductCard key={product.id} product={product} />;
          })}
        </div>
      </div>
    </section>
  );
}
