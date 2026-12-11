import Image from "next/image";
import NewsletterSignup from "./NewsletterSignup";
import FooterLinks from "./FooterLinks";
import { SparkleIcon } from "../icons";
import { paymentMethods } from "../../data/site";

function LegalRow() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="flex flex-col justify-between gap-5 py-7 sm:flex-row sm:items-center">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] text-white/60">
        <span>© {currentYear} lumé Studio. All rights reserved.</span>
        <a href="#" className="hover:text-white">Privacy</a>
        <a href="#" className="hover:text-white">Terms</a>
        <a href="#" className="hover:text-white">Cookies</a>
      </div>

      <ul className="flex flex-wrap gap-1.5">
        {paymentMethods.map(function (payment) {
          return (
            <li
              key={payment}
              className="rounded-md bg-white/10 px-2.5 py-1 text-[10px] font-medium text-white/70"
            >
              {payment}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// Small centred wordmark with two sparkles (home page).
function SmallWordmark() {
  return (
    <div className="flex items-center justify-center gap-4 pb-10 pt-2">
      <SparkleIcon className="h-3 w-3 text-lime" />
      <Image
        src="/images/wordmark.png"
        alt="lumé"
        width={240}
        height={90}
        sizes="(min-width: 640px) 240px, 160px"
        className="h-auto w-[160px] sm:w-[240px]"
      />
      <SparkleIcon className="h-3 w-3 text-lime" />
    </div>
  );
}

// Huge wordmark cut off by the bottom edge (collection page design).
function LargeWordmark() {
  return (
    <div className="-mb-[6%] flex justify-center pt-4">
      <Image
        src="/images/wordmark.png"
        alt="lumé"
        width={240}
        height={90}
        sizes="(min-width: 1024px) 560px, 60vw"
        className="h-auto w-[60%] max-w-[560px]"
      />
    </div>
  );
}

// The site footer. wordmark can be "small" (default) or "large".
export default function Footer(props) {
  return (
    <footer className="overflow-hidden rounded-t-3xl bg-ink text-cream">
      <div className="mx-auto max-w-page px-5 sm:px-8 lg:px-16">
        <NewsletterSignup />
        <FooterLinks />
        <LegalRow />
        {props.wordmark === "large" ? <LargeWordmark /> : <SmallWordmark />}
      </div>
    </footer>
  );
}
