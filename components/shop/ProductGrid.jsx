import ProductCard from "../product/ProductCard";
import EditorialCard from "./EditorialCard";

// The product grid on the collection page.
// view: "grid" (3 columns on large screens) or "list" (1 column).
// The editorial card is placed after the products.
export default function ProductGrid(props) {
  let gridClass = "grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3";
  if (props.view === "list") {
    gridClass = "grid grid-cols-1 gap-y-8 sm:grid-cols-2";
  }

  if (props.products.length === 0) {
    return (
      <p className="rounded-3xl bg-white p-10 text-center text-sm text-muted">
        No products match these filters.
      </p>
    );
  }

  return (
    <div className={gridClass}>
      {props.products.map(function (product) {
        return (
          <ProductCard
            key={product.id}
            product={product}
            imageSizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          />
        );
      })}
      {props.editorialCard && <EditorialCard card={props.editorialCard} />}
    </div>
  );
}
