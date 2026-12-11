"use client";

import { useState } from "react";
import { ChevronDownIcon } from "../../icons";

// One collapsible block of the sidebar, e.g. "Category" or "Price".
// defaultOpen decides if it starts open.
export default function FilterSection(props) {
  const [isOpen, setIsOpen] = useState(props.defaultOpen !== false);

  let chevronClass = "h-2 w-2.5 transition-transform";
  if (isOpen) {
    chevronClass = chevronClass + " rotate-180";
  }

  return (
    <div className="border-b border-line py-4">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={function () {
          setIsOpen(!isOpen);
        }}
        className="flex w-full items-center justify-between text-xs font-semibold"
      >
        {props.title}
        <ChevronDownIcon className={chevronClass} />
      </button>

      {isOpen && <div className="mt-3">{props.children}</div>}
    </div>
  );
}
