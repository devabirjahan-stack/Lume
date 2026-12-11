"use client";

import { useState } from "react";
import CollectionHeader from "./CollectionHeader";
import FilterSidebar from "./filters/FilterSidebar";
import ActiveFilters from "./ActiveFilters";
import ProductGrid from "./ProductGrid";
import LoadMore from "./LoadMore";
import PillTabs from "../ui/PillTabs";
import { getProductsByIds, filterByCategory } from "../../data/products";
import {
  collectionInfo,
  collectionProductIds,
  categoryTabs,
  sidebarCategories,
  sizeOptions,
  colorOptions,
  sortOptions,
  priceLimits,
  initialFilters,
  editorialCard,
} from "../../data/collection";

const collectionProducts = getProductsByIds(collectionProductIds);

// Adds the value to the list if missing, removes it if present.
function toggleInList(list, value) {
  if (list.indexOf(value) === -1) {
    return list.concat([value]);
  }
  return list.filter(function (item) {
    return item !== value;
  });
}

// Sorts a copy of the products. "Featured" keeps the original order.
function sortProducts(list, sort) {
  const copy = list.slice();
  function price(product) {
    return product.salePrice || product.price;
  }
  if (sort === "Price: low to high") {
    copy.sort(function (a, b) {
      return price(a) - price(b);
    });
  } else if (sort === "Price: high to low") {
    copy.sort(function (a, b) {
      return price(b) - price(a);
    });
  } else if (sort === "Top rated") {
    copy.sort(function (a, b) {
      return Number(b.rating) - Number(a.rating);
    });
  }
  return copy;
}

// Everything below the header on the Women's collection page.
//
// Note: the sidebar filters and active chips are fully wired to state, but
// only the top category tabs and sort change which products show. That
// matches the design (filters set, all 8 products visible). Hook the
// `filters` object up to your real product API to filter for real.
export default function CollectionPage() {
  const [activeTab, setActiveTab] = useState("All");
  const [sort, setSort] = useState("Featured");
  const [view, setView] = useState("grid");
  const [filters, setFilters] = useState(initialFilters);

  function updateFilters(changes) {
    setFilters(Object.assign({}, filters, changes));
  }

  function clearAll() {
    setFilters({
      categories: [],
      price: { min: priceLimits.min, max: priceLimits.max },
      sizes: [],
      colors: [],
      inStockOnly: false,
    });
  }

  // Build the chips shown in the "Active:" row from the filter state.
  const chips = [];
  filters.categories.forEach(function (category) {
    chips.push({
      key: "cat-" + category,
      label: category,
      onRemove: function () {
        updateFilters({ categories: toggleInList(filters.categories, category) });
      },
    });
  });
  if (filters.price.min !== priceLimits.min || filters.price.max !== priceLimits.max) {
    chips.push({
      key: "price",
      label: "$" + filters.price.min + " – $" + filters.price.max,
      onRemove: function () {
        updateFilters({ price: { min: priceLimits.min, max: priceLimits.max } });
      },
    });
  }
  filters.sizes.forEach(function (size) {
    chips.push({
      key: "size-" + size,
      label: "Size " + size,
      onRemove: function () {
        updateFilters({ sizes: toggleInList(filters.sizes, size) });
      },
    });
  });
  filters.colors.forEach(function (color) {
    chips.push({
      key: "color-" + color,
      label: color,
      onRemove: function () {
        updateFilters({ colors: toggleInList(filters.colors, color) });
      },
    });
  });

  const visibleProducts = sortProducts(filterByCategory(collectionProducts, activeTab), sort);

  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-page px-4 pb-20 pt-2 sm:px-8 lg:px-16">
        <CollectionHeader
          info={collectionInfo}
          sortOptions={sortOptions}
          sort={sort}
          onSortChange={setSort}
          view={view}
          onViewChange={setView}
        />

        <PillTabs
          size="sm"
          className="mt-6"
          options={categoryTabs}
          active={activeTab}
          onChange={setActiveTab}
        />

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[200px_1fr] lg:gap-6">
          <FilterSidebar
            filters={filters}
            categories={sidebarCategories}
            sizes={sizeOptions}
            colors={colorOptions}
            priceLimits={priceLimits}
            onClearAll={clearAll}
            onToggleCategory={function (category) {
              updateFilters({ categories: toggleInList(filters.categories, category) });
            }}
            onPriceChange={function (price) {
              updateFilters({ price: price });
            }}
            onToggleSize={function (size) {
              updateFilters({ sizes: toggleInList(filters.sizes, size) });
            }}
            onToggleColor={function (color) {
              updateFilters({ colors: toggleInList(filters.colors, color) });
            }}
            onInStockChange={function (value) {
              updateFilters({ inStockOnly: value });
            }}
          />

          <div>
            <ActiveFilters chips={chips} />
            <div className="mt-4">
              <ProductGrid
                products={visibleProducts}
                view={view}
                editorialCard={activeTab === "All" ? editorialCard : null}
              />
            </div>
            <LoadMore shown={visibleProducts.length} total={collectionInfo.totalProducts} />
          </div>
        </div>
      </div>
    </section>
  );
}
