// All the small line icons used across the site.
// Every icon takes an optional className to change its size or colour.

function StrokeIcon(props) {
  return (
    <svg
      viewBox={props.viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={props.strokeWidth || 1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={props.className}
    >
      {props.children}
    </svg>
  );
}

export function ArrowUpRightIcon(props) {
  return (
    <StrokeIcon viewBox="0 0 16 16" strokeWidth="1.4" className={props.className || "h-4 w-4"}>
      <path d="M4.5 11.5 11.5 4.5M11.5 4.5H5.5M11.5 4.5v6" />
    </StrokeIcon>
  );
}

export function ArrowRightIcon(props) {
  return (
    <StrokeIcon viewBox="0 0 16 16" strokeWidth="1.4" className={props.className || "h-4 w-4"}>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </StrokeIcon>
  );
}

export function ArrowLeftIcon(props) {
  return (
    <StrokeIcon viewBox="0 0 16 16" strokeWidth="1.4" className={props.className || "h-4 w-4"}>
      <path d="M13 8H3M7 4 3 8l4 4" />
    </StrokeIcon>
  );
}

export function ChevronDownIcon(props) {
  return (
    <StrokeIcon viewBox="0 0 10 6" strokeWidth="1.4" className={props.className || "h-2 w-2.5"}>
      <path d="M1 1.5 5 5l4-3.5" />
    </StrokeIcon>
  );
}

export function SparkleIcon(props) {
  return (
    <svg viewBox="0 0 10 10" fill="currentColor" aria-hidden className={props.className || "h-2.5 w-2.5"}>
      <path d="M5 0c.3 2.7 2.3 4.7 5 5-2.7.3-4.7 2.3-5 5-.3-2.7-2.3-4.7-5-5 2.7-.3 4.7-2.3 5-5Z" />
    </svg>
  );
}

export function SearchIcon(props) {
  return (
    <StrokeIcon viewBox="0 0 20 20" className={props.className || "h-4 w-4"}>
      <circle cx="8.5" cy="8.5" r="5.5" />
      <path d="m12.5 12.5 4 4" />
    </StrokeIcon>
  );
}

export function UserIcon(props) {
  return (
    <StrokeIcon viewBox="0 0 20 20" className={props.className || "h-5 w-5"}>
      <circle cx="10" cy="6.5" r="3.2" />
      <path d="M3.8 17c.7-3.4 3.1-5.2 6.2-5.2s5.5 1.8 6.2 5.2" />
    </StrokeIcon>
  );
}

export function HeartIcon(props) {
  let fillColor = "none";
  if (props.filled) {
    fillColor = "currentColor";
  }
  return (
    <svg viewBox="0 0 24 24" fill={fillColor} aria-hidden className={props.className || "h-4 w-4"}>
      <path
        d="M12 20.5s-7-4.5-9-9.2C1.4 7.6 4 4.5 7.5 4.5c2 0 3.6 1 4.5 2.5.9-1.5 2.5-2.5 4.5-2.5 3.5 0 6.1 3.1 4.5 6.8-2 4.7-9 9.2-9 9.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BagIcon(props) {
  return (
    <StrokeIcon viewBox="0 0 20 20" className={props.className || "h-5 w-5"}>
      <path d="M3.6 6.6h12.8l1 11.2H2.6l1-11.2Z" />
      <path d="M7.2 9V5.6a2.8 2.8 0 0 1 5.6 0V9" />
    </StrokeIcon>
  );
}

export function MenuIcon(props) {
  return (
    <StrokeIcon viewBox="0 0 20 20" strokeWidth="1.6" className={props.className || "h-5 w-5"}>
      <path d="M3 6h14M3 10h14M3 14h14" />
    </StrokeIcon>
  );
}

export function CloseIcon(props) {
  return (
    <StrokeIcon viewBox="0 0 20 20" strokeWidth="1.6" className={props.className || "h-5 w-5"}>
      <path d="M5 5l10 10M15 5 5 15" />
    </StrokeIcon>
  );
}

// ----- icons used on the collection page -----

export function CheckIcon(props) {
  return (
    <StrokeIcon viewBox="0 0 12 12" strokeWidth="1.8" className={props.className || "h-2.5 w-2.5"}>
      <path d="m2.5 6.2 2.3 2.3 4.7-5" />
    </StrokeIcon>
  );
}

export function FilterIcon(props) {
  return (
    <StrokeIcon viewBox="0 0 16 16" strokeWidth="1.5" className={props.className || "h-3.5 w-3.5"}>
      <path d="M2 4h12M4.5 8h7M7 12h2" />
    </StrokeIcon>
  );
}

export function GridIcon(props) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden className={props.className || "h-3.5 w-3.5"}>
      <rect x="2" y="2" width="5" height="5" rx="1.2" />
      <rect x="9" y="2" width="5" height="5" rx="1.2" />
      <rect x="2" y="9" width="5" height="5" rx="1.2" />
      <rect x="9" y="9" width="5" height="5" rx="1.2" />
    </svg>
  );
}

export function ListIcon(props) {
  return (
    <StrokeIcon viewBox="0 0 16 16" strokeWidth="1.6" className={props.className || "h-3.5 w-3.5"}>
      <path d="M2.5 4h11M2.5 8h11M2.5 12h11" />
    </StrokeIcon>
  );
}

export function PlusIcon(props) {
  return (
    <StrokeIcon viewBox="0 0 12 12" strokeWidth="1.6" className={props.className || "h-3 w-3"}>
      <path d="M6 2v8M2 6h8" />
    </StrokeIcon>
  );
}
