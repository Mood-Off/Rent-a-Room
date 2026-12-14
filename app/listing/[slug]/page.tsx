import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import FavouriteButton from "@/components/FavouriteButton";
import ListingCard from "@/components/ListingCard";
import {
  formatPrice,
  GENDER_LABELS,
  getListingBySlug,
  getSimilar,
  listings,
  TYPE_LABELS,
} from "@/lib/data";
import { MapPinIcon, PhoneIcon, ShieldCheckIcon, StarIcon } from "@/components/icons";

export function generateStaticParams() {
  return listings.map((l) => ({ slug: l.slug }));
}

// Static export: only the slugs above exist as real files, so unknown slugs
// must fall through to the 404 page instead of rendering dynamically.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const listing = getListingBySlug(slug);
  if (!listing) return { title: "Listing not found" };
  return {
    title: `${listing.name} — ${formatPrice(listing.price)}/month, ${listing.area}`,
    description: listing.description.slice(0, 155),
  };
}

function AmenityIcon({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-neutral-50 px-4 py-3 text-sm font-medium text-neutral-700">
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-xs font-black text-rose-600 shadow-sm">
        ✓
      </span>
      {label}
    </div>
  );
}

export default async function ListingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const listing = getListingBySlug(slug);
  if (!listing) notFound();

  const similar = getSimilar(listing);
  const whatsapp = listing.owner.phone.replace(/[^0-9]/g, "");

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Breadcrumb */}
      <nav className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-neutral-500">
        <Link href="/" className="hover:text-rose-600">Home</Link>
        <span>/</span>
        <Link href="/search" className="hover:text-rose-600">Explore</Link>
        <span>/</span>
        <Link href={`/search?area=${encodeURIComponent(listing.area)}`} className="hover:text-rose-600">
          {listing.area}
        </Link>
        <span>/</span>
        <span className="text-neutral-900">{listing.name}</span>
      </nav>

      {/* Title row */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-neutral-900 px-3 py-1 text-xs font-bold text-white">
              {TYPE_LABELS[listing.type]}
            </span>
            <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-bold text-neutral-700">
              {GENDER_LABELS[listing.gender]}
            </span>
            {listing.verified && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                <ShieldCheckIcon className="h-3.5 w-3.5" /> Verified
              </span>
            )}
          </div>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
            {listing.name}
          </h1>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-neutral-600">
            <span className="flex items-center gap-1.5">
              <MapPinIcon className="h-4 w-4 text-neutral-400" />
              {listing.address}
            </span>
            <span className="flex items-center gap-1">
              <StarIcon className="h-4 w-4 text-amber-500" />
              <strong className="text-neutral-900">{listing.rating.toFixed(1)}</strong>
              <span className="text-neutral-400">({listing.reviews} reviews)</span>
            </span>
          </p>
        </div>
        <FavouriteButton id={listing.id} className="relative" />
      </div>

      {/* Gallery */}
      <div className="mt-6 grid gap-2 overflow-hidden rounded-2xl sm:grid-cols-4 sm:grid-rows-2">
        <div className="relative col-span-4 h-64 sm:col-span-2 sm:row-span-2 sm:h-[460px]">
          <Image
            src={listing.images[0]}
            alt={`${listing.name} — main photo`}
            fill
            priority
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        {listing.images.slice(1, 5).map((src, i) => (
          <div key={src} className="relative hidden h-[226px] sm:block">
            <Image
              src={src}
              alt={`${listing.name} — photo ${i + 2}`}
              fill
              sizes="25vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
        {/* Left column */}
        <div className="space-y-9">
          <section className="border-b border-neutral-200 pb-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold">
                  {listing.type === "rent"
                    ? "Entire place for you"
                    : `${TYPE_LABELS[listing.type]} · ${GENDER_LABELS[listing.gender]}`}
                </h2>
                <p className="mt-1 text-sm text-neutral-500">
                  {listing.occupancy}
                  {listing.meals ? " · Meals included" : " · No mess (optional)"}
                </p>
              </div>
              <p className="text-sm text-neutral-500">
                Deposit:{" "}
                <span className="font-bold text-neutral-900">
                  {formatPrice(listing.deposit)}
                </span>
              </p>
            </div>
            <p className="mt-4 leading-relaxed text-neutral-700">
              {listing.description}
            </p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-lg bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700">
              <MapPinIcon className="h-4 w-4" />
              {listing.near}
            </p>
          </section>

          <section className="border-b border-neutral-200 pb-7">
            <h2 className="text-lg font-bold">What this place offers</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {listing.amenities.map((a) => (
                <AmenityIcon key={a} label={a} />
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold">Where you&apos;ll be</h2>
            <div className="mt-4 overflow-hidden rounded-2xl border border-neutral-200">
              <iframe
                title={`Map of ${listing.area}, Guwahati`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  `${listing.area}, Guwahati`
                )}&output=embed`}
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="mt-2 text-sm text-neutral-500">{listing.address}</p>
          </section>
        </div>

        {/* Contact card */}
        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-lg">
            <div className="flex items-baseline justify-between">
              <p>
                <span className="text-2xl font-extrabold">
                  {formatPrice(listing.price)}
                </span>
                <span className="text-sm text-neutral-500"> /month</span>
              </p>
              <span className="flex items-center gap-1 text-sm font-medium">
                <StarIcon className="h-4 w-4 text-amber-500" />
                {listing.rating.toFixed(1)}
              </span>
            </div>
            <p className="mt-1 text-xs text-neutral-400">
              {listing.occupancy} · {formatPrice(listing.deposit)} refundable deposit
            </p>

            <a
              href={`tel:${listing.owner.phone}`}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-rose-700"
            >
              <PhoneIcon className="h-4 w-4" />
              Call owner
            </a>
            <a
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                `Hi, I saw "${listing.name}" on Rent a room and would like to know more.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 flex w-full items-center justify-center rounded-xl border border-neutral-300 bg-white px-5 py-3.5 text-sm font-bold text-neutral-800 transition hover:border-neutral-500"
            >
              Message on WhatsApp
            </a>

            <div className="mt-5 rounded-xl bg-neutral-50 p-4 text-sm">
              <p className="font-semibold text-neutral-900">{listing.owner.name}</p>
              <p className="mt-0.5 text-neutral-500">Listing owner</p>
            </div>

            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-neutral-400">
              <ShieldCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              Rent a room never charges students a brokerage. Pay rent only to the
              owner.
            </p>
          </div>
        </aside>
      </div>

      {/* Similar */}
      {similar.length > 0 && (
        <section className="mt-14 border-t border-neutral-200 pt-10">
          <h2 className="text-xl font-bold sm:text-2xl">Similar stays nearby</h2>
          <div className="mt-6 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {similar.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
