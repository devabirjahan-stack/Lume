import Wordmark from "../ui/Wordmark";
import { footerLinkGroups, socialLinks, contactInfo } from "../../data/site";

function SocialIcons() {
  return (
    <div className="mt-4 flex gap-2">
      {socialLinks.map(function (social) {
        return (
          <a
            key={social.name}
            href="#"
            aria-label={social.name}
            className="grid h-8 w-8 place-items-center rounded-full border border-white/15 transition-colors hover:bg-lime hover:text-ink"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
              aria-hidden
            >
              {social.path}
            </svg>
          </a>
        );
      })}
    </div>
  );
}

function FooterHeading(props) {
  return (
    <h3 className="mb-4 text-[11px] font-medium uppercase tracking-[0.12em] text-white/60">
      {props.children}
    </h3>
  );
}

// Brand blurb, the three link columns and the contact column.
export default function FooterLinks() {
  return (
    <div className="grid grid-cols-2 gap-9 border-b border-white/10 py-10 sm:grid-cols-3 lg:grid-cols-5">
      <div className="col-span-2 sm:col-span-3 lg:col-span-1">
        <Wordmark className="text-2xl" />
        <p className="mt-3 max-w-[220px] text-[11px] leading-6 text-white/60">
          Considered essentials for modern living. Designed in Copenhagen, made responsibly.
        </p>
        <SocialIcons />
      </div>

      {footerLinkGroups.map(function (group) {
        return (
          <nav key={group.heading} aria-label={group.heading}>
            <FooterHeading>{group.heading}</FooterHeading>
            <ul className="space-y-2.5">
              {group.links.map(function (link) {
                return (
                  <li key={link}>
                    <a href="#" className="text-xs text-white/75 transition-colors hover:text-lime">
                      {link}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        );
      })}

      <div>
        <FooterHeading>Get in touch</FooterHeading>
        <a href={"mailto:" + contactInfo.email} className="text-xs font-medium hover:text-lime">
          {contactInfo.email}
        </a>
        <p className="mt-2 text-xs text-white/75">{contactInfo.phone}</p>
        <p className="mt-2 text-[11px] leading-relaxed text-white/60">{contactInfo.hours}</p>
      </div>
    </div>
  );
}
