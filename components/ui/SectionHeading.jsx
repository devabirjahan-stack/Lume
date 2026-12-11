// Small grey label + big serif title with an italic last part.
// Example: <SectionHeading eyebrow="Browse" title="Shop by" italic="category" />
export default function SectionHeading(props) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-widest text-muted">
        {props.eyebrow}
      </p>
      <h2 className="mt-2 font-serif text-4xl sm:text-5xl">
        {props.title} <em className="italic">{props.italic}</em>
      </h2>
    </div>
  );
}
