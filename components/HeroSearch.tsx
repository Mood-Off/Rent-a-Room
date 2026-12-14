"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AREAS } from "@/lib/data";
import type { Gender, ListingType } from "@/lib/types";
import { SearchIcon } from "./icons";

const BUDGETS = [
  { label: "Any budget", value: "" },
  { label: "Under ₹5,000", value: "5000" },
  { label: "Under ₹7,000", value: "7000" },
  { label: "Under ₹9,000", value: "9000" },
  { label: "Under ₹12,000", value: "12000" },
];

const GENDERS: { label: string; value: Gender | "" }[] = [
  { label: "Anyone", value: "" },
  { label: "Boys", value: "boys" },
  { label: "Girls", value: "girls" },
];

const TYPES: { label: string; value: ListingType | "" }[] = [
  { label: "All types", value: "" },
  { label: "PG", value: "pg" },
  { label: "Hostel", value: "hostel" },
  { label: "Room for rent", value: "rent" },
];

export default function HeroSearch() {
  const router = useRouter();
  const [area, setArea] = useState("");
  const [type, setType] = useState<ListingType | "">("");
  const [maxPrice, setMaxPrice] = useState("");
  const [gender, setGender] = useState<Gender | "">("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (area) params.set("area", area);
    if (type) params.set("type", type);
    if (maxPrice) params.set("maxPrice", maxPrice);
    if (gender) params.set("gender", gender);
    const qs = params.toString();
    router.push(`/search${qs ? `?${qs}` : ""}`);
  }

  const fieldClass =
    "h-14 w-full appearance-none rounded-xl border-0 bg-transparent px-4 text-sm font-medium text-neutral-800 outline-none ring-1 ring-neutral-200 transition focus:ring-2 focus:ring-rose-500";

  return (
    <form
      onSubmit={submit}
      className="flex w-full flex-col gap-2 rounded-2xl bg-white p-2 shadow-xl ring-1 ring-black/5 sm:flex-row sm:rounded-full sm:shadow-2xl"
    >
      <label className="sr-only" htmlFor="hero-area">Area</label>
      <select
        id="hero-area"
        value={area}
        onChange={(e) => setArea(e.target.value)}
        className={fieldClass}
      >
        <option value="">Where in Guwahati?</option>
        {AREAS.map((a) => (
          <option key={a} value={a}>
            {a}
          </option>
        ))}
      </select>

      <label className="sr-only" htmlFor="hero-type">Property type</label>
      <select
        id="hero-type"
        value={type}
        onChange={(e) => setType(e.target.value as ListingType | "")}
        className={fieldClass}
      >
        {TYPES.map((t) => (
          <option key={t.value} value={t.value}>
            {t.label}
          </option>
        ))}
      </select>

      <label className="sr-only" htmlFor="hero-budget">Monthly budget</label>
      <select
        id="hero-budget"
        value={maxPrice}
        onChange={(e) => setMaxPrice(e.target.value)}
        className={fieldClass}
      >
        {BUDGETS.map((b) => (
          <option key={b.value} value={b.value}>
            {b.label}
          </option>
        ))}
      </select>

      <label className="sr-only" htmlFor="hero-gender">Preferred for</label>
      <select
        id="hero-gender"
        value={gender}
        onChange={(e) => setGender(e.target.value as Gender | "")}
        className={fieldClass}
      >
        {GENDERS.map((g) => (
          <option key={g.value} value={g.value}>
            {g.label}
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="flex h-14 shrink-0 items-center justify-center gap-2 rounded-xl bg-rose-600 px-7 text-sm font-bold text-white transition hover:bg-rose-700 sm:rounded-full"
      >
        <SearchIcon className="h-4 w-4" />
        Search
      </button>
    </form>
  );
}
