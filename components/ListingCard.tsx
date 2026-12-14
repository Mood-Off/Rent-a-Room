import Image from "next/image";
import Link from "next/link";
import { formatPrice, GENDER_LABELS, TYPE_LABELS } from "@/lib/data";
import type { Listing } from "@/lib/types";
import FavouriteButton from "./FavouriteButton";
import { StarIcon } from "./icons";

export default function ListingCard({
  listing,
  priority = false,
}: {
  listing: Listing;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/listing/${listing.slug}`}
      className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-100">
        <Image
          src={listing.images[0]}
          alt={listing.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-300 group-hover:scale-[1.04]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-neutral-800 shadow-sm">
          {TYPE_LABELS[listing.type]}
        </span>
        <FavouriteButton id={listing.id} />
      </div>

      <div className="mt-3 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-sm font-medium text-neutral-500">
            {listing.area} · {GENDER_LABELS[listing.gender]}
          </p>
          <span className="flex shrink-0 items-center gap-1 text-sm font-medium">
            <StarIcon className="h-3.5 w-3.5 text-amber-500" />
            {listing.rating.toFixed(1)}
            <span className="font-normal text-neutral-400">({listing.reviews})</span>
          </span>
        </div>
        <h3 className="line-clamp-1 font-semibold text-neutral-900 group-hover:text-rose-700">
          {listing.name}
        </h3>
        <p className="line-clamp-1 text-sm text-neutral-500">{listing.near}</p>
        <p className="pt-1">
          <span className="text-base font-bold text-neutral-900">
            {formatPrice(listing.price)}
          </span>
          <span className="text-sm text-neutral-500"> /month</span>
        </p>
      </div>
    </Link>
  );
}
