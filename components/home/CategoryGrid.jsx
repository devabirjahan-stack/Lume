import CategoryCard from "./CategoryCard";
import PromoCard from "./PromoCard";
import SectionHeading from "../ui/SectionHeading";
import ArrowCircle from "../ui/ArrowCircle";

// The "Shop by category" area with the three photos and two small promo cards.
export default function CategoryGrid() {
  return (
    <section id="categories" className="bg-cream">
      <div className="mx-auto max-w-page px-4 py-16 sm:px-8 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Browse" title="Shop by" italic="category" />

          <a
            href="/shop/women"
            className="group inline-flex items-center gap-3 rounded-full bg-white py-2 pl-5 pr-2 text-sm font-medium shadow-sm"
          >
            View all categories
            <ArrowCircle size="h-8 w-8" colors="bg-ink text-lime" nudge />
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
              <PromoCard
                theme="lime"
                eyebrow="Just landed"
                titleTop="New"
                titleBottom="arrivals"
                note="120 new styles"
              />
              <PromoCard
                theme="dark"
                eyebrow="The perfect gift"
                titleTop="Gift"
                titleBottom="cards"
                note="From $25"
              />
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
