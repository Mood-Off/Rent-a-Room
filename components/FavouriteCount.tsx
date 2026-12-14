"use client";

import Link from "next/link";
import { useFavourites } from "@/lib/favourites";
import { HeartIcon } from "./icons";

export default function FavouriteCount() {
  const favourites = useFavourites();
  const n = favourites.length;
  return (
    <Link
      href="/favourites"
      className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-neutral-700 transition hover:bg-neutral-100 hover:text-rose-600"
      aria-label={`Favourites${n ? ` (${n})` : ""}`}
    >
      <HeartIcon filled={n > 0} className="h-5 w-5" />
      {n > 0 && (
        <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white">
          {n}
        </span>
      )}
    </Link>
  );
}
