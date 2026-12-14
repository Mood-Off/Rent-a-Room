import Link from "next/link";
import FavouriteCount from "./FavouriteCount";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2" aria-label="Rent a room home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-rose-600 font-black text-white">
            R
          </span>
          <span className="text-lg font-extrabold tracking-tight text-neutral-900">
            Rent a room
            <span className="ml-1 text-xs font-medium text-neutral-400">Guwahati</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <Link
            href="/search"
            className="rounded-full px-4 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-100"
          >
            Explore
          </Link>
          <Link
            href="/list-your-property"
            className="rounded-full px-4 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-100"
          >
            List your property
          </Link>
        </nav>

        <div className="flex items-center gap-1">
          <FavouriteCount />
          <Link
            href="/list-your-property"
            className="ml-1 hidden rounded-full bg-neutral-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-600 sm:inline-block"
          >
            List your PG
          </Link>
        </div>
      </div>
    </header>
  );
}
