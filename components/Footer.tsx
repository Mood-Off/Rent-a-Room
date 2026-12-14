import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-rose-600 font-black text-white">
                R
              </span>
              <span className="text-lg font-extrabold text-neutral-900">Rent a room</span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-neutral-500">
              Find verified PGs, hostels and rooms on rent in Guwahati — built for
              students, by people who have been through the search themselves.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-neutral-900">
              Explore
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-neutral-600">
              <li><Link href="/search" className="hover:text-rose-600">All listings</Link></li>
              <li><Link href="/search?type=pg" className="hover:text-rose-600">PGs in Guwahati</Link></li>
              <li><Link href="/search?type=hostel" className="hover:text-rose-600">Hostels</Link></li>
              <li><Link href="/search?type=rent" className="hover:text-rose-600">Rooms for rent</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-neutral-900">
              For owners
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-neutral-600">
              <li><Link href="/list-your-property" className="hover:text-rose-600">List your property</Link></li>
              <li><Link href="/favourites" className="hover:text-rose-600">Saved listings</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-neutral-900">
              Popular areas
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-neutral-600">
              <li><Link href="/search?area=Zoo+Road" className="hover:text-rose-600">Zoo Road</Link></li>
              <li><Link href="/search?area=GS+Road" className="hover:text-rose-600">GS Road</Link></li>
              <li><Link href="/search?area=Chandmari" className="hover:text-rose-600">Chandmari</Link></li>
              <li><Link href="/search?area=Jorabat" className="hover:text-rose-600">Jorabat</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-neutral-200 pt-6 text-center text-xs text-neutral-400">
          © 2026 Rent a room · Guwahati. Demo project — listings are
          sample data.
        </div>
      </div>
    </footer>
  );
}
