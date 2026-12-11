import Image from "next/image";
import ArrowCircle from "../ui/ArrowCircle";
import { reviewPhotos, trustItems } from "../../data/home";

function CollectionTag() {
  return (
    <p className="inline-flex items-center gap-2.5 rounded-full bg-cream py-1.5 pl-2 pr-4">
      <span className="rounded-full bg-lime px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider">
        New
      </span>
      <span className="text-[12px] font-medium text-ink/80">Spring / Summer &apos;26 Collection</span>
    </p>
  );
}

function HeroButtons() {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-3.5">
      <a
        href="#best-sellers"
        className="group inline-flex items-center gap-3.5 rounded-full bg-ink py-2 pl-6 pr-2 text-sm font-medium text-white transition-colors hover:bg-ink/90"
      >
        Shop the collection
        <ArrowCircle colors="bg-lime text-ink" nudge />
      </a>

      <a
        href="#categories"
        className="inline-flex items-center rounded-full border border-ink/15 bg-white px-6 py-3.5 text-sm font-medium transition-colors hover:border-ink/40"
      >
        Explore lookbook
      </a>
    </div>
  );
}

function SocialProof() {
  return (
    <div className="mt-12 flex items-center gap-3.5 pt-4">
      <div className="flex -space-x-2.5">
        {reviewPhotos.map(function (photo) {
          return (
            <span
              key={photo.image}
              className={
                "relative block h-9 w-9 overflow-hidden rounded-full border-2 border-white " + photo.bgClass
              }
            >
              <Image src={photo.image} alt="" fill sizes="36px" className="object-cover" />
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
        <p className="text-[12px] text-muted">Loved by 20,000+ customers</p>
      </div>
    </div>
  );
}

function FeaturedProductChip() {
  return (
    <a
      href="#best-sellers"
      className="group absolute bottom-6 left-6 flex items-center gap-3.5 rounded-2xl bg-white p-2.5 pr-4 shadow-[0_18px_40px_-20px_rgba(17,17,17,0.35)] transition-transform duration-200 hover:-translate-y-0.5"
    >
      <span className="relative block h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-sand">
        <Image src="/images/product-tote.png" alt="Mara leather tote" fill sizes="56px" className="object-cover" />
      </span>

      <span className="block">
        <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
          Featured
        </span>
        <span className="mt-0.5 block text-sm font-semibold leading-tight">Mara Leather Tote</span>
        <span className="mt-0.5 block text-[12px] font-medium text-muted">$189.00</span>
      </span>

      <span className="ml-2">
        <ArrowCircle colors="bg-ink text-white" nudge />
      </span>
    </a>
  );
}

function HeroImage() {
  return (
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
        <p className="font-serif text-[32px] leading-none tracking-tight">-30%</p>
        <p className="mt-1 text-[11px] font-medium text-ink/80">on linen essentials</p>
      </div>

      <FeaturedProductChip />
    </div>
  );
}

function TrustStrip() {
  return (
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
  );
}

// The big intro block with the headline, photos and the green trust strip.
export default function Hero() {
  return (
    <section className="bg-cream">
      <div className="mx-auto w-full max-w-page px-4 pb-8 pt-4 sm:px-8 lg:px-16">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-[28px] bg-white p-8 sm:p-12 lg:p-14">
            <div>
              <CollectionTag />

              <h1 className="mt-8 font-serif text-[48px] leading-[0.98] tracking-[-0.02em] sm:text-[68px] lg:text-[80px]">
                Quiet luxury,
                <br />
                <em className="italic">everyday</em> wear.
              </h1>

              <p className="mt-6 max-w-[26rem] text-[15px] leading-[1.6] text-muted sm:text-base">
                Thoughtfully made essentials in natural fabrics — designed to last, priced to live in.
                Free returns for 30 days.
              </p>

              <HeroButtons />
            </div>

            <SocialProof />
          </div>

          <HeroImage />
        </div>
      </div>

      <TrustStrip />
    </section>
  );
}
