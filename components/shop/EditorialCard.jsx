import Image from "next/image";
import ArrowCircle from "../ui/ArrowCircle";

// The "Style guide — The Linen Edit" story card that sits in the product grid.
export default function EditorialCard(props) {
  const card = props.card;

  return (
    <a
      href={card.href}
      className="group relative block min-h-[360px] overflow-hidden rounded-3xl bg-sand sm:min-h-0"
    >
      <Image
        src={card.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />

      <span className="absolute left-4 right-4 top-4 block rounded-2xl bg-white/90 p-4 backdrop-blur-sm">
        <span className="block text-[9px] font-semibold uppercase tracking-[0.14em] text-muted">
          {card.eyebrow}
        </span>
        <span className="mt-2 block font-serif text-2xl leading-tight">
          {card.title}
          <br />
          <em className="italic">{card.titleItalic}</em>
        </span>
      </span>

      <span className="absolute bottom-4 left-4 inline-flex items-center gap-3 rounded-full bg-lime py-1.5 pl-4 pr-1.5 text-xs font-medium text-ink">
        {card.cta}
        <ArrowCircle size="h-7 w-7" colors="bg-ink text-lime" nudge />
      </span>
    </a>
  );
}
