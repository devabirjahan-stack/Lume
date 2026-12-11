import FilterSection from "./FilterSection";
import CheckboxList from "./CheckboxList";
import PriceRange from "./PriceRange";
import SizePicker from "./SizePicker";
import ToggleSwitch from "./ToggleSwitch";
import ColorSwatches from "../../ui/ColorSwatches";
import { FilterIcon } from "../../icons";

// The left column with every filter.
// filters is the current filter state; the page owns it and passes the
// change handlers in, so the active chips above the grid stay in sync.
export default function FilterSidebar(props) {
  const filters = props.filters;

  return (
    <aside aria-label="Filters" className="text-ink">
      <div className="flex items-center justify-between border-b border-line pb-4">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <FilterIcon /> Filters
        </p>
        <button type="button" onClick={props.onClearAll} className="text-[11px] text-muted underline hover:text-ink">
          Clear all
        </button>
      </div>

      <FilterSection title="Category">
        <CheckboxList items={props.categories} checked={filters.categories} onToggle={props.onToggleCategory} />
      </FilterSection>

      <FilterSection title="Price">
        <PriceRange value={filters.price} limits={props.priceLimits} onChange={props.onPriceChange} />
      </FilterSection>

      <FilterSection title="Size">
        <SizePicker sizes={props.sizes} selected={filters.sizes} onToggle={props.onToggleSize} />
      </FilterSection>

      <FilterSection title="Color">
        <ColorSwatches
          size="md"
          colors={props.colors}
          selected={filters.colors}
          onToggle={props.onToggleColor}
        />
      </FilterSection>

      <FilterSection title="Rating" defaultOpen={false}>
        <p className="text-xs text-muted">4★ & up</p>
      </FilterSection>

      <FilterSection title="Material" defaultOpen={false}>
        <p className="text-xs text-muted">Linen, cotton, wool, leather</p>
      </FilterSection>

      <ToggleSwitch label="In stock only" checked={filters.inStockOnly} onChange={props.onInStockChange} />
    </aside>
  );
}
