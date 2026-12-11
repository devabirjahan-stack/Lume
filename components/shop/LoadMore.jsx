// "Showing 8 of 248 products", a progress line and the "Load more" button.
export default function LoadMore(props) {
  let percent = 0;
  if (props.total > 0) {
    percent = Math.min(100, (props.shown / props.total) * 100);
  }

  return (
    <div className="mt-10 flex flex-col items-center gap-3">
      <p className="text-[11px] text-muted">
        Showing {props.shown} of {props.total} products
      </p>
      <div className="h-0.5 w-40 overflow-hidden rounded bg-line">
        <div className="h-full bg-ink" style={{ width: percent + "%" }} />
      </div>
      {props.shown < props.total && (
        <button
          type="button"
          onClick={props.onLoadMore}
          className="mt-2 rounded-full border border-ink/15 bg-white px-5 py-2 text-xs font-medium transition-colors hover:border-ink/40"
        >
          Load more products
        </button>
      )}
    </div>
  );
}
