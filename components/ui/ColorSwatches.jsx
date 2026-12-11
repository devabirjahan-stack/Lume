// A row of round colour dots. The selected one gets a ring.
// colors: list of { name, hex } or plain hex strings.
// selected: list of names/hexes that are selected.
// onToggle(colorKey) is called when a dot is clicked.
// size: "sm" for product cards, "md" for the filter sidebar.
export default function ColorSwatches(props) {
  let dotSize = "h-4 w-4";
  let gap = "gap-2";
  if (props.size === "md") {
    dotSize = "h-6 w-6";
    gap = "gap-2.5";
  }

  return (
    <div className={"flex flex-wrap items-center " + gap}>
      {props.colors.map(function (color, index) {
        let key = color;
        let hex = color;
        let name = "Color " + (index + 1);
        if (typeof color === "object") {
          key = color.name;
          hex = color.hex;
          name = color.name;
        }

        const isSelected = props.selected.indexOf(key) !== -1;

        let ringClass = "hover:scale-110";
        if (isSelected) {
          ringClass = "ring-1 ring-ink ring-offset-2 ring-offset-cream";
        }

        let label = name;
        if (props.labelSuffix) {
          label = name + " " + props.labelSuffix;
        }

        return (
          <button
            key={key}
            type="button"
            aria-label={label}
            aria-pressed={isSelected}
            onClick={function () {
              props.onToggle(key);
            }}
            style={{ backgroundColor: hex }}
            className={"rounded-full border border-ink/15 transition-transform " + dotSize + " " + ringClass}
          />
        );
      })}
    </div>
  );
}
