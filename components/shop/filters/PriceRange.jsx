// Two-handle price slider with two number boxes underneath.
// value: { min, max }, limits: { min, max }, onChange(newValue).
export default function PriceRange(props) {
  const value = props.value;
  const limits = props.limits;
  const span = limits.max - limits.min;

  const leftPercent = ((value.min - limits.min) / span) * 100;
  const rightPercent = ((value.max - limits.min) / span) * 100;

  function setMin(newMin) {
    let min = Number(newMin);
    if (min > value.max) {
      min = value.max;
    }
    if (min < limits.min) {
      min = limits.min;
    }
    props.onChange({ min: min, max: value.max });
  }

  function setMax(newMax) {
    let max = Number(newMax);
    if (max < value.min) {
      max = value.min;
    }
    if (max > limits.max) {
      max = limits.max;
    }
    props.onChange({ min: value.min, max: max });
  }

  // The real range inputs are invisible; only their thumbs can be grabbed.
  const sliderClass =
    "pointer-events-none absolute inset-0 h-4 w-full appearance-none bg-transparent " +
    "[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5 " +
    "[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 " +
    "[&::-webkit-slider-thumb]:border-ink [&::-webkit-slider-thumb]:bg-white " +
    "[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-3.5 [&::-moz-range-thumb]:w-3.5 " +
    "[&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-ink [&::-moz-range-thumb]:bg-white";

  return (
    <div>
      <div className="relative h-4">
        <div className="absolute top-1/2 h-0.5 w-full -translate-y-1/2 rounded bg-line" />
        <div
          className="absolute top-1/2 h-0.5 -translate-y-1/2 rounded bg-ink"
          style={{ left: leftPercent + "%", right: 100 - rightPercent + "%" }}
        />
        <input
          type="range"
          aria-label="Minimum price"
          min={limits.min}
          max={limits.max}
          value={value.min}
          onChange={function (event) {
            setMin(event.target.value);
          }}
          className={sliderClass}
        />
        <input
          type="range"
          aria-label="Maximum price"
          min={limits.min}
          max={limits.max}
          value={value.max}
          onChange={function (event) {
            setMax(event.target.value);
          }}
          className={sliderClass}
        />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <PriceBox label="Minimum price" value={value.min} onChange={setMin} />
        <PriceBox label="Maximum price" value={value.max} onChange={setMax} />
      </div>
    </div>
  );
}

function PriceBox(props) {
  return (
    <label className="flex h-9 items-center rounded-lg border border-line bg-white px-3 text-xs">
      <span aria-hidden>$</span>
      <span className="sr-only">{props.label}</span>
      <input
        type="number"
        value={props.value}
        onChange={function (event) {
          props.onChange(event.target.value);
        }}
        className="w-full bg-transparent outline-none"
      />
    </label>
  );
}
