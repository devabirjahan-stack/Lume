import Breadcrumbs from "./Breadcrumbs";
import SortSelect from "./SortSelect";
import ViewToggle from "./ViewToggle";

// Breadcrumbs, big title, product count, sort dropdown and view toggle.
export default function CollectionHeader(props) {
  const info = props.info;

  return (
    <div>
      <Breadcrumbs items={info.breadcrumbs} />

      <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="font-serif text-5xl leading-none tracking-tight sm:text-6xl">
            {info.title} <em className="italic">{info.titleItalic}</em>
          </h1>
          <p className="mt-3 text-xs text-muted">
            {info.totalProducts} products · {info.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <SortSelect options={props.sortOptions} value={props.sort} onChange={props.onSortChange} />
          <ViewToggle view={props.view} onChange={props.onViewChange} />
        </div>
      </div>
    </div>
  );
}
