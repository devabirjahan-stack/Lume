// A small on/off switch with a label, e.g. "In stock only".
export default function ToggleSwitch(props) {
  let trackClass = "bg-line";
  let knobClass = "translate-x-0.5 bg-white";
  if (props.checked) {
    trackClass = "bg-ink";
    knobClass = "translate-x-[18px] bg-lime";
  }

  return (
    <label className="flex cursor-pointer items-center justify-between py-4 text-xs font-semibold">
      {props.label}
      <input
        type="checkbox"
        role="switch"
        className="sr-only"
        checked={props.checked}
        onChange={function () {
          props.onChange(!props.checked);
        }}
      />
      <span className={"flex h-5 w-9 items-center rounded-full transition-colors " + trackClass}>
        <span className={"h-4 w-4 rounded-full transition-transform " + knobClass} />
      </span>
    </label>
  );
}
