"use client";

import { useState } from "react";
import AnnouncementBar from "./AnnouncementBar";
import HeaderActions from "./HeaderActions";
import { DesktopNav, MobileNav } from "./NavLinks";
import Wordmark from "../ui/Wordmark";
import { UserIcon, HeartIcon } from "../icons";

// The top bar and navigation used on every page.
// activeLink: label of the nav link to highlight, e.g. "Shop".
export default function Header(props) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function handleMenuClick() {
    setIsMenuOpen(!isMenuOpen);
  }

  function handleMenuLinkClick() {
    setIsMenuOpen(false);
  }

  return (
    <header className="w-full bg-cream">
      <AnnouncementBar />

      <nav className="mx-auto flex max-w-page items-center justify-between gap-4 px-4 py-5 sm:px-8 lg:px-16">
        <Wordmark />
        <DesktopNav activeLink={props.activeLink} />
        <HeaderActions
          cartCount={props.cartCount === undefined ? 2 : props.cartCount}
          isMenuOpen={isMenuOpen}
          onMenuClick={handleMenuClick}
        />
      </nav>

      {isMenuOpen && (
        <div className="border-t border-line bg-cream px-4 pb-6 sm:px-8 lg:hidden">
          <MobileNav onLinkClick={handleMenuLinkClick} />

          <div className="mt-2 flex items-center gap-3 border-t border-line pt-5 text-sm">
            <a href="/#benefits" className="flex items-center gap-2 text-muted">
              <UserIcon className="h-4 w-4" /> Account
            </a>
            <a href="/#best-sellers" className="flex items-center gap-2 text-muted">
              <HeartIcon className="h-4 w-4" /> Wishlist
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
