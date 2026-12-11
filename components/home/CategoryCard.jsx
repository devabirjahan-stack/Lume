import Image from "next/image";
import ArrowCircle from "../ui/ArrowCircle";

// One picture card that links to a category.
export default function CategoryCard(props) {
  return (
    <a
      href={props.href || "#best-sellers"}
      className={
        "group relative block min-h-[440px] overflow-hidden rounded-3xl bg-sand " + (props.className || "")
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
        <ArrowCircle colors="bg-ink text-lime" />
      </span>
    </a>
  );
}
