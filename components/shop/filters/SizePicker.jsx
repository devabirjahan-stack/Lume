// Row of square size buttons (XS, S, M, L, XL). More than one can be picked.
export default function SizePicker(props) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {props.sizes.map(function (size) {
        const isSelected = props.selected.indexOf(size) !== -1;

        let colorClass = "border border-line bg-white text-ink hover:border-ink/40";
        if (isSelected) {
          colorClass = "bg-ink text-white";
        }

        return (
          <button
            key={size}
            type="button"
            aria-pressed={isSelected}
            onClick={function () {
              props.onToggle(size);
            }}
            className={"h-8 min-w-[2rem] rounded-lg px-1.5text-[11px] font-medium transition-colors " + colorClass}
          >
            {size}
          </button>
        );
      })}
    </div>
  );
}
