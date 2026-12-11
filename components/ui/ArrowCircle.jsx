import { ArrowUpRightIcon, ArrowRightIcon } from "../icons";

// The round arrow "bubble" used inside many buttons and cards.
// Pass size (e.g. "h-9 w-9") and colours (e.g. "bg-ink text-lime").
// Set nudge to make it move up-right when its parent "group" is hovered.
export default function ArrowCircle(props) {
  const size = props.size || "h-9 w-9";
  const colors = props.colors || "bg-ink text-lime";

  let motion = "";
  if (props.nudge) {
    motion =
      " transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5";
  }

  let icon = <ArrowUpRightIcon className={props.iconClassName} />;
  if (props.direction === "right") {
    icon = <ArrowRightIcon className={props.iconClassName} />;
  }

  return (
    <span className={"grid shrink-0 place-items-center rounded-full " + size + " " + colors + motion}>
      {icon}
    </span>
  );
}
