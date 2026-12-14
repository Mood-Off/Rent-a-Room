"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  AMENITIES,
  AREAS,
  filterListings,
  GENDER_LABELS,
  TYPE_LABELS,
} from "@/lib/data";
import type { Gender, ListingType } from "@/lib/types";
import ListingCard from "./ListingCard";
import { SearchIcon, ShieldCheckIcon } from "./icons";

type Sort = "recommended" | "price-asc" | "price-desc" | "rating";

const PRICE_BANDS = [
  { label: "Any price", value: "" },
  { label: "≤ ₹5,000", value: "5000" },
  { label: "≤ ₹7,000", value: "7000" },
  { label: "≤ ₹9,000", value: "9000" },
  { label: "≤ ₹12,000", value: "12000" },
];

const SORTS: { label: string; value: Sort }[] = [
  { label: "Recommended", value: "recommended" },
  { label: "Price: low to high", value: "price-asc" },
  { label: "Price: high to low", value: "price-desc" },
  { label: "Top rated", value: "rating" },
];

export default function SearchPanel() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramsKey = searchParams.toString();

  const [q, setQ] = useState(searchParams.get("q") ?? "");
  const [type, setType] = useState<ListingType | "">(
    (searchParams.get("type") as ListingType) || ""
  );
  const [gender, setGender] = useState<Gender | "">(
    (searchParams.get("gender") as Gender) || ""
  );
  const [area, setArea] = useState(searchParams.get("area") ?? "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") ?? "");
  const [amenities, setAmenities] = useState<string[]>(
    searchParams.get("amenities")?.split(",").filter(Boolean) ?? []
  );
  const [sort, setSort] = useState<Sort>("recommended");
  const [showFilters, setShowFilters] = useState(false);

  const writtenKey = useRef<string | null>(null);
  const firstRun = useRef(true);

  // Re-hydrate when the URL changes from outside (footer links, back button)
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      writtenKey.current = paramsKey;
      return;
    }
    if (writtenKey.current === paramsKey) return;
    const p = new URLSearchParams(paramsKey);
    setQ(p.get("q") ?? "");
    setType((p.get("type") as ListingType) || "");
    setGender((p.get("gender") as Gender) || "");
    setArea(p.get("area") ?? "");
    setMaxPrice(p.get("maxPrice") ?? "");
    setAmenities(p.get("amenities")?.split(",").filter(Boolean) ?? []);
    writtenKey.current = paramsKey;
  }, [paramsKey]);

  // Reflect filter state into the URL (debounced for the text input)
  useEffect(() => {
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    if (type) p.set("type", type);
    if (gender) p.set("gender", gender);
    if (area) p.set("area", area);
    if (maxPrice) p.set("maxPrice", maxPrice);
    if (amenities.length) p.set("amenities", amenities.join(","));
    const next = p.toString();
    if (next === paramsKey) return;
    const t = setTimeout(() => {
      writtenKey.current = next;
      router.replace(`/search${next ? `?${next}` : ""}`);
    }, 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, type, gender, area, maxPrice, amenities]);

  const results = filterListings({
    q,
    type,
    gender,
    area,
    maxPrice: maxPrice ? Number(maxPrice) : undefined,
    amenities,
    sort,
  });

  const hasFilters = Boolean(q || type || gender || area || maxPrice || amenities.length);

  function clearAll() {
    setQ("");
    setType("");
    setGender("");
    setArea("");
    setMaxPrice("");
    setAmenities([]);
    writtenKey.current = "";
    router.replace("/search");
  }

  function toggleAmenity(a: string) {
    setAmenities((prev) =>
      prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]
    );
  }

  const chip =
    "rounded-full border px-3 py-1.5 text-sm font-medium transition";

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
      {/* Filters */}
      <aside className={`${showFilters ? "block" : "hidden"} lg:block`}>
        <div className="sticky top-24 space-y-6 rounded-2xl border border-neutral-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-neutral-900">Filters</h2>
            {hasFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="text-sm font-semibold text-rose-600 hover:underline"
              >
                Clear all
              </button>
            )}
          </div>

          <div>
            <label htmlFor="f-q" className="mb-1.5 block text-sm font-semibold text-neutral-800">
              Keyword
            </label>
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                id="f-q"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="College, area, name…"
                className="w-full rounded-xl border border-neutral-200 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-rose-500 focus:ring-2 focus:ring-rose-100"
              />
            </div>
          </div>

          <div>
            <label htmlFor="f-type" className="mb-1.5 block text-sm font-semibold text-neutral-800">
              Type
            </label>
            <select
              id="f-type"
              value={type}
              onChange={(e) => setType(e.target.value as ListingType | "")}
              className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-rose-500"
            >
              <option value="">All types</option>
              <option value="pg">PG</option>
              <option value="hostel">Hostel</option>
              <option value="rent">Room for rent</option>
            </select>
          </div>

          <div>
            <label htmlFor="f-gender" className="mb-1.5 block text-sm font-semibold text-neutral-800">
              Suitable for
            </label>
            <select
              id="f-gender"
              value={gender}
              onChange={(e) => setGender(e.target.value as Gender | "")}
              className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-rose-500"
            >
              <option value="">Anyone</option>
              <option value="boys">Boys</option>
              <option value="girls">Girls</option>
            </select>
          </div>

          <div>
            <label htmlFor="f-area" className="mb-1.5 block text-sm font-semibold text-neutral-800">
              Area
            </label>
            <select
              id="f-area"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-rose-500"
            >
              <option value="">All areas</option>
              {AREAS.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="f-price" className="mb-1.5 block text-sm font-semibold text-neutral-800">
              Monthly rent
            </label>
            <select
              id="f-price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-rose-500"
            >
              {PRICE_BANDS.map((b) => (
                <option key={b.value} value={b.value}>
                  {b.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold text-neutral-800">Must have</p>
            <div className="flex flex-wrap gap-1.5">
              {AMENITIES.map((a) => {
                const on = amenities.includes(a);
                return (
                  <button
                    key={a}
                    type="button"
                    onClick={() => toggleAmenity(a)}
                    aria-pressed={on}
                    className={`${chip} ${
                      on
                        ? "border-rose-600 bg-rose-600 text-white"
                        : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400"
                    }`}
                  >
                    {a}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </aside>

      {/* Results */}
      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-neutral-900 sm:text-2xl">
              {results.length} {results.length === 1 ? "stay" : "stays"}
              {area ? ` in ${area}` : " in Guwahati"}
            </h1>
            <p className="mt-0.5 flex items-center gap-1.5 text-sm text-neutral-500">
              <ShieldCheckIcon className="h-4 w-4 text-emerald-600" />
              Verified owners · No brokerage · Direct contact
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowFilters((s) => !s)}
              className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold lg:hidden"
            >
              {showFilters ? "Hide filters" : "Filters"}
            </button>
            <label htmlFor="f-sort" className="sr-only">Sort</label>
            <select
              id="f-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold outline-none"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-neutral-300 bg-white p-12 text-center">
            <p className="text-lg font-semibold text-neutral-900">
              No stays match those filters
            </p>
            <p className="mt-1 text-sm text-neutral-500">
              Try widening your budget or removing a filter or two.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-4 rounded-full bg-rose-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-rose-700"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((l, i) => (
              <ListingCard key={l.id} listing={l} priority={i < 3} />
            ))}
          </div>
        )}

        <p className="mt-8 text-center text-xs text-neutral-400">
          Showing {results.length} of {results.length} results · {TYPE_LABELS.pg} ·{" "}
          {TYPE_LABELS.hostel} · {TYPE_LABELS.rent} ·{" "}
          {Object.values(GENDER_LABELS).join(" · ")}
        </p>
      </section>
    </div>
  );
}
