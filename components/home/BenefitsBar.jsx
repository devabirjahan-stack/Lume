import { benefits } from "../../data/home";

// One white card with a lime icon, title and short text.
function BenefitCard(props) {
  return (
    <li className="rounded-2xl border border-line/70 bg-white px-5 py-5">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-lime text-ink">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden
        >
          {props.icon}
        </svg>
      </span>
      <h3 className="mt-3 text-sm font-semibold">{props.title}</h3>
      <p className="mt-1 text-xs leading-relaxed text-muted">{props.body}</p>
    </li>
  );
}

// Four small white cards about shipping, returns, checkout and support.
export default function BenefitsBar() {
  return (
    <section id="benefits" className="bg-cream">
      <div className="mx-auto max-w-page px-4 pb-16 sm:px-8 lg:px-16">
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(function (benefit) {
            return (
              <BenefitCard key={benefit.title} title={benefit.title} body={benefit.body} icon={benefit.icon} />
            );
          })}
        </ul>
      </div>
    </section>
  );
}
