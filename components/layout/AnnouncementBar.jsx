import { SparkleIcon } from "../icons";
import { announcement } from "../../data/site";

// The thin black bar at the very top of every page.
export default function AnnouncementBar() {
  return (
    <div className="bg-ink text-white">
      <div className="mx-auto flex h-9 max-w-page items-center justify-between px-4 text-xs font-medium sm:px-8 lg:px-16">
        <span className="hidden sm:inline">EN · USD $</span>

        <p className="mx-auto flex items-center gap-2 sm:mx-0">
          <SparkleIcon className="h-2.5 w-2.5 text-lime" />
          <span>{announcement}</span>
          <SparkleIcon className="h-2.5 w-2.5 text-lime" />
        </p>

        <div className="hidden items-center gap-3 sm:flex">
          <a href="/#benefits" className="hover:underline">
            Track order
          </a>
          <span aria-hidden>·</span>
          <a href="/#benefits" className="hover:underline">
            Help
          </a>
        </div>
      </div>
    </div>
  );
}
