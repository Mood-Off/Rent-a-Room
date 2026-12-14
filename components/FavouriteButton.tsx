"use client";

import { toggleFavourite, useFavourites } from "@/lib/favourites";
import { HeartIcon } from "./icons";

export default function FavouriteButton({
  id,
  className = "absolute right-3 top-3",
}: {
  id: string;
  className?: string;
}) {
  const favourites = useFavourites();
  const active = favourites.includes(id);

  return (
    <button
      type="button"
      aria-label={active ? "Remove from favourites" : "Save to favourites"}
      aria-pressed={active}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavourite(id);
      }}
      className={`${className} grid h-9 w-9 place-items-center rounded-full bg-white/90 text-neutral-700 shadow-md ring-1 ring-black/5 transition hover:scale-110 hover:text-rose-600 ${
        active ? "text-rose-600" : ""
      }`}
    >
      <HeartIcon filled={active} className="h-5 w-5" />
    </button>
  );
}
