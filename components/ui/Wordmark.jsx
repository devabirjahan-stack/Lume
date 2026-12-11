// The "lumé." text logo. Pass className to change its size.
export default function Wordmark(props) {
  return (
    <a href="/" className={"font-serif tracking-tight " + (props.className || "text-4xl text-ink")}>
      lumé.
    </a>
  );
}
