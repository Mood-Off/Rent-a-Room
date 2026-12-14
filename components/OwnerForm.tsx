"use client";

import { useState } from "react";
import { AREAS, AMENITIES } from "@/lib/data";
import { ShieldCheckIcon } from "./icons";

const inputClass =
  "w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100";

const labelClass = "mb-1.5 block text-sm font-semibold text-neutral-800";

export default function OwnerForm() {
  const [submitted, setSubmitted] = useState(false);
  const [amenities, setAmenities] = useState<string[]>([]);
  const [error, setError] = useState("");

  function toggleAmenity(a: string) {
    setAmenities((prev) =>
      prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]
    );
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const phone = String(data.get("phone") ?? "");
    const name = String(data.get("name") ?? "").trim();
    if (!name) return setError("Please enter your name.");
    if (!/^[+0-9\s-]{10,15}$/.test(phone))
      return setError("Please enter a valid contact number (10 digits).");
    setError("");
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center sm:p-12">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-600 text-white">
          <ShieldCheckIcon className="h-7 w-7" />
        </div>
        <h2 className="mt-4 text-xl font-bold text-neutral-900">
          Listing submitted for review
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-neutral-600">
          Thanks! Our team will verify your property details and call you within 24
          hours. Once approved, your PG will appear in search results.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-sm font-semibold hover:border-neutral-500"
        >
          Submit another property
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="o-name" className={labelClass}>Your name *</label>
          <input id="o-name" name="name" required placeholder="e.g. Rupam Kalita" className={inputClass} />
        </div>
        <div>
          <label htmlFor="o-phone" className={labelClass}>Contact number *</label>
          <input id="o-phone" name="phone" required inputMode="tel" placeholder="98640 12345" className={inputClass} />
        </div>

        <div>
          <label htmlFor="o-type" className={labelClass}>Property type *</label>
          <select id="o-type" name="type" required defaultValue="pg" className={inputClass}>
            <option value="pg">PG</option>
            <option value="hostel">Hostel</option>
            <option value="rent">Room / flat on rent</option>
          </select>
        </div>
        <div>
          <label htmlFor="o-gender" className={labelClass}>Open to *</label>
          <select id="o-gender" name="gender" required defaultValue="boys" className={inputClass}>
            <option value="boys">Boys</option>
            <option value="girls">Girls</option>
            <option value="unisex">Co-ed</option>
          </select>
        </div>

        <div>
          <label htmlFor="o-area" className={labelClass}>Area *</label>
          <select id="o-area" name="area" required defaultValue="" className={inputClass}>
            <option value="" disabled>Select an area</option>
            {AREAS.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="o-price" className={labelClass}>Monthly rent (₹) *</label>
          <input id="o-price" name="price" required inputMode="numeric" placeholder="e.g. 6500" className={inputClass} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="o-address" className={labelClass}>Full address *</label>
          <input id="o-address" name="address" required placeholder="House no., road, pin code" className={inputClass} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="o-desc" className={labelClass}>About the property</label>
          <textarea
            id="o-desc"
            name="description"
            rows={4}
            placeholder="Rooms, meals, rules, nearby colleges…"
            className={`${inputClass} resize-y`}
          />
        </div>

        <div className="sm:col-span-2">
          <p className={labelClass}>Amenities</p>
          <div className="flex flex-wrap gap-1.5">
            {AMENITIES.map((a) => {
              const on = amenities.includes(a);
              return (
                <button
                  key={a}
                  type="button"
                  onClick={() => toggleAmenity(a)}
                  aria-pressed={on}
                  className={`rounded-full border px-3 py-1.5 text-sm font-medium transition ${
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

      {error && (
        <p className="mt-4 rounded-lg bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="mt-6 w-full rounded-full bg-rose-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-rose-700 sm:w-auto sm:px-10"
      >
        Submit listing
      </button>
      <p className="mt-3 text-xs text-neutral-400">
        Demo form — submissions are not stored anywhere yet.
      </p>
    </form>
  );
}
