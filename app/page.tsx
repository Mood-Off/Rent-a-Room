import Image from "next/image";
import Link from "next/link";
import HeroSearch from "@/components/HeroSearch";
import ListingCard from "@/components/ListingCard";
import { SearchIcon, ShieldCheckIcon, StarIcon } from "@/components/icons";
import { areaCounts, getFeatured, listings } from "@/lib/data";

const STEPS = [
  {
    title: "Search your area",
    text: "Filter by colony, college nearby, budget and whether you need a PG, hostel or a room of your own.",
  },
  {
    title: "Shortlist & compare",
    text: "Save favourites, compare rents side by side and check amenities, meals and rules in one place.",
  },
  {
    title: "Call the owner directly",
    text: "Every listing shows the owner's number. No brokerage, no agents in between — talk straight to them.",
  },
];

const CATEGORIES = [
  {
    type: "pg",
    title: "PGs",
    text: "Meals, WiFi and housekeeping included",
    accent: "bg-rose-50 text-rose-700",
  },
  {
    type: "hostel",
    title: "Hostels",
    text: "Budget stays with wardens & study halls",
    accent: "bg-amber-50 text-amber-700",
  },
  {
    type: "rent",
    title: "Rooms on rent",
    text: "1BHKs and single rooms for students",
    accent: "bg-emerald-50 text-emerald-700",
  },
] as const;

export default function Home() {
  const featured = getFeatured();
  const areas = areaCounts();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-rose-600 via-rose-500 to-orange-400">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_20%,white_1px,transparent_1px)] [background-size:28px_28px]" />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20">
          <div className="mx-auto max-w-3xl text-center text-white">
            <p className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold backdrop-blur">
              <ShieldCheckIcon className="h-4 w-4" />
              100% verified listings · zero brokerage
            </p>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Your next PG in Guwahati,
              <br className="hidden sm:block" /> without the headache
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/90 sm:text-lg">
              From Zoo Road to Jorabat — find hostels, PGs and rooms that fit a
              student&apos;s budget, all in one place.
            </p>
          </div>

          <div className="mx-auto mt-8 max-w-4xl">
            <HeroSearch />
            <div className="mt-4 flex flex-wrap justify-center gap-2 text-sm">
              {["Zoo Road", "GS Road", "Chandmari", "Jorabat", "Khanapara"].map((a) => (
                <Link
                  key={a}
                  href={`/search?area=${encodeURIComponent(a)}`}
                  className="rounded-full bg-white/20 px-3.5 py-1.5 font-medium text-white backdrop-blur transition hover:bg-white/30"
                >
                  {a}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 text-center sm:px-6 lg:grid-cols-4">
          {[
            { n: `${listings.length}+`, l: "Listed stays" },
            { n: "18", l: "Areas covered" },
            { n: "0%", l: "Brokerage charged" },
            { n: "24 hrs", l: "Owner response time" },
          ].map((s) => (
            <div key={s.l}>
              <p className="text-3xl font-extrabold text-neutral-900">{s.n}</p>
              <p className="mt-1 text-sm text-neutral-500">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular areas */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Popular areas in Guwahati
            </h2>
            <p className="mt-1 text-neutral-500">
              Pick a colony — we&apos;ll show what&apos;s available there.
            </p>
          </div>
          <Link href="/search" className="hidden text-sm font-semibold text-rose-600 hover:underline sm:block">
            View all →
          </Link>
        </div>
        <div className="mt-6 flex flex-wrap gap-2.5">
          {areas.map(({ area, count }) => (
            <Link
              key={area}
              href={`/search?area=${encodeURIComponent(area)}`}
              className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
            >
              {area}
              <span className="ml-1.5 text-xs text-neutral-400">{count}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="bg-neutral-50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Featured stays
              </h2>
              <p className="mt-1 text-neutral-500">
                Top-rated places students keep coming back to.
              </p>
            </div>
            <Link
              href="/search"
              className="text-sm font-semibold text-rose-600 hover:underline"
            >
              See all →
            </Link>
          </div>
          <div className="mt-8 grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((l, i) => (
              <ListingCard key={l.id} listing={l} priority={i < 3} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Find by stay type
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {CATEGORIES.map((c) => (
            <Link
              key={c.type}
              href={`/search?type=${c.type}`}
              className="group rounded-2xl border border-neutral-200 p-6 transition hover:border-rose-300 hover:shadow-lg"
            >
              <span
                className={`grid h-12 w-12 place-items-center rounded-xl ${c.accent}`}
              >
                <SearchIcon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-bold group-hover:text-rose-700">
                {c.title}
              </h3>
              <p className="mt-1 text-sm text-neutral-500">{c.text}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-neutral-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
            How Rent a room works
          </h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-3">
            {STEPS.map((s, i) => (
              <div key={s.title} className="text-center sm:text-left">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-rose-600 text-lg font-black">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  {s.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-3xl rounded-3xl border border-neutral-200 bg-white p-8 text-center shadow-sm sm:p-12">
          <div className="flex justify-center gap-1 text-amber-500">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} className="h-5 w-5" />
            ))}
          </div>
          <p className="mt-4 text-lg font-medium leading-relaxed text-neutral-800">
            &ldquo;I moved from Dibrugarh for my master&apos;s at Cotton University.
            Found a girls&apos; PG on Zoo Road here in two days — the owner&apos;s
            number was right on the page, no agent cut anything.&rdquo;
          </p>
          <p className="mt-4 text-sm text-neutral-500">
            — Ritu, MA English · Cotton University
          </p>
        </div>
      </section>

      {/* Owner CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-rose-600 px-6 py-12 text-white sm:px-12">
          <div className="relative max-w-2xl">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Own a PG or hostel in Guwahati?
            </h2>
            <p className="mt-2 text-white/90">
              List it on Rent a room and reach thousands of students looking for a
              place — free for the first 3 months.
            </p>
            <Link
              href="/list-your-property"
              className="mt-6 inline-block rounded-full bg-white px-7 py-3 text-sm font-bold text-rose-700 transition hover:bg-neutral-100"
            >
              List your property
            </Link>
          </div>
          <Image
            src="https://picsum.photos/seed/ownercta/600/400"
            alt=""
            width={280}
            height={187}
            className="absolute -right-10 bottom-0 hidden h-48 w-72 translate-y-6 rotate-6 rounded-2xl object-cover opacity-30 lg:block"
          />
        </div>
      </section>
    </>
  );
}
