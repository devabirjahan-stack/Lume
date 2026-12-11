// "Home / Shop / Women". The last item has no href and is the current page.
export default function Breadcrumbs(props) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-xs text-muted">
        {props.items.map(function (item, index) {
          const isLast = index === props.items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-2">
              {item.href ? (
                <a href={item.href} className="hover:text-ink">
                  {item.label}
                </a>
              ) : (
                <span aria-current="page">{item.label}</span>
              )}
              {!isLast && <span aria-hidden>/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
