// A row of round pill buttons where one is selected.
// Used by "Best sellers" filters and the collection category tabs.
// size can be "md" (default) or "sm".
export default function PillTabs(props) {
  let sizeClass = "px-4 py-2 text-sm";
  if (props.size === "sm") {
    sizeClass = "px-3.5 py-1.5 text-xs";
  }

  return (
    <div className={"flex flex-wrap items-center gap-2 " + (props.className || "")}>
      {props.options.map(function (option) {
        const isActive = props.active === option;

        let colorClass = "bg-white text-ink hover:bg-black/5";
        if (isActive) {
          colorClass = "bg-ink text-white";
        }

        return (
          <button
            key={option}
            type="button"
            aria-pressed={isActive}
            onClick={function () {
              props.onChange(option);
            }}
            className={"rounded-full font-medium transition-colors " + sizeClass + " " + colorClass}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
