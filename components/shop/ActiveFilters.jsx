import { CloseIcon } from "../icons";

// The "Active: [Apparel ×] [$50 – $250 ×] ..." row above the grid.
// chips: [{ key, label, onRemove }].
export default function ActiveFilters(props) {
  if (props.chips.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-[11px] text-muted">Active:</span>
      {props.chips.map(function (chip) {
        return (
          <button
            key={chip.key}
            type="button"
            onClick={chip.onRemove}
            aria-label={"Remove filter " + chip.label}
            className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[11px] font-medium shadow-sm hover:bg-black/5"
          >
            {chip.label}
            <CloseIcon className="h-2.5 w-2.5" />
          </button>
        );
      })}
    </div>
  );
}
