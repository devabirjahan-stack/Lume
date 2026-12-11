import { SearchIcon, UserIcon, HeartIcon, BagIcon, MenuIcon, CloseIcon } from "../icons";

const roundWhiteButton =
  "hidden h-11 w-11 items-center justify-center rounded-full bg-white transition-transform hover:scale-105 sm:flex";

// Search box, account, wishlist, cart and the mobile menu button.
export default function HeaderActions(props) {
  let menuLabel = "Open menu";
  if (props.isMenuOpen) {
    menuLabel = "Close menu";
  }

  return (
    <div className="flex items-center gap-2.5">
      <label className="hidden h-11 w-56 items-center gap-2 rounded-full border border-line bg-white px-4 xl:flex">
        <SearchIcon className="h-4 w-4 shrink-0 text-muted" />
        <span className="sr-only">Search products</span>
        <input
          type="search"
          placeholder="Search products…"
          className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
        />
      </label>

      <a href="/#benefits" aria-label="Account" className={roundWhiteButton}>
        <UserIcon />
      </a>

      <a href="/#best-sellers" aria-label="Wishlist" className={roundWhiteButton}>
        <HeartIcon className="h-5 w-5" />
      </a>

      <a
        href="/#best-sellers"
        aria-label={"Cart, " + props.cartCount + " items"}
        className="relative flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white transition-transform hover:scale-105"
      >
        <BagIcon />
        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-lime text-xs font-semibold text-ink">
          {props.cartCount}
        </span>
      </a>

      <button
        type="button"
        aria-label={menuLabel}
        aria-expanded={props.isMenuOpen}
        onClick={props.onMenuClick}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-white lg:hidden"
      >
        {props.isMenuOpen ? <CloseIcon /> : <MenuIcon />}
      </button>
    </div>
  );
}
