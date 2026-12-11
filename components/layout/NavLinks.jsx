import { ChevronDownIcon } from "../icons";
import { navLinks } from "../../data/site";

// Builds the class name for one desktop nav link.
// The active link is dark, the sale link is red, the rest are normal.
function getNavLinkClass(link, isActive) {
  const basicStyle =
    "flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors";

  if (isActive) {
    return basicStyle + " bg-ink text-white";
  }
  if (link.sale) {
    return basicStyle + " text-sale hover:bg-black/5";
  }
  return basicStyle + " text-ink hover:bg-black/5";
}

// The white pill of links shown on large screens.
export function DesktopNav(props) {
  return (
    <ul className="hidden items-center gap-1 rounded-full bg-white p-1.5 shadow-sm lg:flex">
      {navLinks.map(function (link) {
        const isActive = link.label === props.activeLink;
        return (
          <li key={link.label}>
            <a
              href={link.href}
              aria-current={isActive ? "page" : undefined}
              className={getNavLinkClass(link, isActive)}
            >
              {link.label}
              {link.dropdown && <ChevronDownIcon />}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

// The list of links shown when the mobile menu is open.
export function MobileNav(props) {
  return (
    <ul className="flex flex-col py-2">
      {navLinks.map(function (link) {
        let linkColor = "text-ink";
        if (link.sale) {
          linkColor = "text-sale";
        }

        return (
          <li key={link.label}>
            <a
              href={link.href}
              onClick={props.onLinkClick}
              className={"flex items-center justify-between py-3 text-base font-medium " + linkColor}
            >
              {link.label}
              {link.dropdown && <ChevronDownIcon className="h-2.5 w-3" />}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
