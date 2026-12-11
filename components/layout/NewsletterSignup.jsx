import ArrowCircle from "../ui/ArrowCircle";

// "Join the lumé club" heading and the email form at the top of the footer.
export default function NewsletterSignup() {
  return (
    <div className="flex flex-col justify-between gap-8 border-b border-white/10 py-12 lg:flex-row lg:items-center lg:py-14">
      <div>
        <h2 className="font-serif text-4xl leading-[1.08] tracking-tight sm:text-5xl">
          Join the lumé club,
          <br />
          <em className="italic">get 15% off.</em>
        </h2>
        <p className="mt-4 max-w-sm text-xs leading-relaxed text-white/60">
          Early access to drops, members-only sales and styling notes. No spam, ever.
        </p>
      </div>

      <div className="w-full lg:max-w-[370px]">
        <form className="flex items-center rounded-full border border-white/10 bg-white/10 p-1">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder="Enter your email address"
            className="min-w-0 flex-1 bg-transparent px-4 py-2 text-xs text-white outline-none placeholder:text-white/60"
          />
          <button
            type="submit"
            className="flex shrink-0 items-center gap-2 rounded-full bg-lime py-2 pl-4 pr-2 text-xs font-medium text-ink transition-opacity hover:opacity-90"
          >
            Subscribe
            <ArrowCircle size="h-6 w-6" colors="bg-ink text-lime" iconClassName="h-3 w-3" />
          </button>
        </form>

        <p className="mt-2 text-[11px] text-white/60">
          By subscribing you agree to our{" "}
          <a href="#" className="underline">
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </div>
  );
}
