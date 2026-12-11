import ArrowCircle from "../ui/ArrowCircle";

// Small coloured card like "New arrivals" or "Gift cards".
// theme: "lime" or "dark".
export default function PromoCard(props) {
  let cardColors = "bg-lime text-ink";
  let eyebrowColor = "text-ink/70";
  let noteColor = "font-medium";
  let arrowColors = "bg-ink text-lime";

  if (props.theme === "dark") {
    cardColors = "bg-ink text-white";
    eyebrowColor = "text-white/60";
    noteColor = "text-white/80";
    arrowColors = "bg-lime text-ink";
  }

  return (
    <a
      href={props.href || "#best-sellers"}
      className={"group flex min-h-[240px] flex-col justify-between rounded-3xl p-6 " + cardColors}
    >
      <span>
        <span className={"block text-[11px] font-semibold uppercase tracking-wider " + eyebrowColor}>
          {props.eyebrow}
        </span>
        <span className="mt-2 block font-serif text-3xl leading-tight">
          {props.titleTop}
          <br />
          {props.titleBottom}
        </span>
      </span>

      <span className="flex items-center justify-between gap-2">
        <span className={"text-xs " + noteColor}>{props.note}</span>
        <ArrowCircle colors={arrowColors} nudge />
      </span>
    </a>
  );
}
