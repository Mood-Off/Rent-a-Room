import Link from "next/link";
import OwnerForm from "@/components/OwnerForm";

export const metadata = {
  title: "List your PG, hostel or room",
};

const PERKS = [
  "Free to list — no commission on rent",
  "Direct calls from students, no middlemen",
  "Verified badge after a quick phone check",
  "Edit or take down your listing anytime",
];

export default function ListYourPropertyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-rose-600">
            For owners
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Fill your empty rooms with students
          </h1>
          <p className="mt-3 text-neutral-600 leading-relaxed">
            Rent a room is where Guwahati students look first. Add your property once
            and keep the rooms occupied through the session.
          </p>

          <ul className="mt-6 space-y-3">
            {PERKS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm text-neutral-700">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-100 text-xs font-black text-emerald-700">
                  ✓
                </span>
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-2xl bg-neutral-50 p-5 text-sm text-neutral-600">
            <p className="font-semibold text-neutral-900">Prefer to talk?</p>
            <p className="mt-1">
              Call us on <span className="font-bold text-neutral-900">+91 70020 12345</span>{" "}
              (10 am–7 pm) and we&apos;ll add the listing for you.
            </p>
          </div>

          <Link
            href="/search"
            className="mt-6 inline-block text-sm font-semibold text-rose-600 hover:underline"
          >
            ← Back to listings
          </Link>
        </div>

        <OwnerForm />
      </div>
    </div>
  );
}
