import { ChevronDownIcon } from "../icons";

// The white "Sort by: Featured" dropdown.
export default function SortSelect(props) {
  return (
    <label className="relative flex h-10 items-center rounded-full bg-white pl-4 pr-9 text-xs shadow-sm">
      <span className="text-muted">Sort by:&nbsp;</span>
      <select
        value={props.value}
        onChange={function (event) {
          props.onChange(event.target.value);
        }}
        className="appearance-none bg-transparent font-medium text-ink outline-none"
      >
        {props.options.map(function (option) {
          return (
            <option key={option} value={option}>
              {option}
            </option>
          );
        })}
      </select>
      <ChevronDownIcon className="pointer-events-none absolute right-4 h-2 w-2.5" />
    </label>
  );
}
