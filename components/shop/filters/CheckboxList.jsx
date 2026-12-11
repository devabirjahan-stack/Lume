import { CheckIcon } from "../../icons";

// A list of checkboxes with a count, e.g. "Apparel (112)".
// items: [{ label, count }], checked: list of labels, onToggle(label).
export default function CheckboxList(props) {
  return (
    <ul className="space-y-2.5">
      {props.items.map(function (item) {
        const isChecked = props.checked.indexOf(item.label) !== -1;

        let boxClass = "border border-line bg-white";
        if (isChecked) {
          boxClass = "bg-ink text-lime";
        }

        return (
          <li key={item.label}>
            <label className="flex cursor-pointer items-center gap-2.5 text-xs">
              <input
                type="checkbox"
                className="sr-only"
                checked={isChecked}
                onChange={function () {
                  props.onToggle(item.label);
                }}
              />
              <span className={"grid h-4 w-4 place-items-center rounded " + boxClass}>
                {isChecked && <CheckIcon />}
              </span>
              <span className="font-medium">{item.label}</span>
              <span className="text-muted">({item.count})</span>
            </label>
          </li>
        );
      })}
    </ul>
  );
}
