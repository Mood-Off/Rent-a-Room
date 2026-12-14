"use client";

import Link from "next/link";
import ListingCard from "@/components/ListingCard";
import { HeartIcon } from "@/components/icons";
import { useFavourites } from "@/lib/favourites";
import { listings } from "@/lib/data";

export default function FavouritesPage() {
  const favourites = useFavourites();
  const saved = listings.filter((l) => favourites.includes(l.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
        Your shortlist
      </h1>
      <p className="mt-1 text-neutral-500">
        {saved.length === 0
          ? "Save stays with the heart icon and they'll show up here."
          : `${saved.length} ${saved.length === 1 ? "stay" : "stays"} saved on this device.`}
      </p>

      {saved.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-14 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-white text-rose-600 shadow-sm">
            <HeartIcon className="h-7 w-7" />
          </span>
          <p className="mt-4 text-lg font-semibold">Nothing saved yet</p>
          <p className="mx-auto mt-1 max-w-sm text-sm text-neutral-500">
            Tap the heart on any listing to keep it here while you compare.
          </p>
          <Link
            href="/search"
            className="mt-6 inline-block rounded-full bg-rose-600 px-6 py-3 text-sm font-bold text-white hover:bg-rose-700"
          >
            Explore stays
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {saved.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      )}
    </div>
  );
}
