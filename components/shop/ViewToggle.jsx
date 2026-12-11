import { GridIcon, ListIcon } from "../icons";

function ToggleButton(props) {
  let colorClass = "bg-white text-ink hover:bg-black/5";
  if (props.isActive) {
    colorClass = "bg-ink text-white";
  }
  return (
    <button
      type="button"
      aria-label={props.label}
      aria-pressed={props.isActive}
      onClick={props.onClick}
      className={"grid h-10 w-10 place-items-center rounded-full transition-colors " + colorClass}
    >
      {props.children}
    </button>
  );
}

// Switch between grid view and list view.
export default function ViewToggle(props) {
  return (
    <div className="flex items-center gap-1.5">
      <ToggleButton
        label="Grid view"
        isActive={props.view === "grid"}
        onClick={function () {
          props.onChange("grid");
        }}
      >
        <GridIcon />
      </ToggleButton>
      <ToggleButton
        label="List view"
        isActive={props.view === "list"}
        onClick={function () {
          props.onChange("list");
        }}
      >
        <ListIcon />
      </ToggleButton>
    </div>
  );
}
