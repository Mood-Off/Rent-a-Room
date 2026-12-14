import { Suspense } from "react";
import SearchPanel from "@/components/SearchPanel";

export const metadata = {
  title: "Search PGs, Hostels & Rooms in Guwahati",
};

function SearchFallback() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse px-4 py-10 sm:px-6">
      <div className="h-8 w-64 rounded-lg bg-neutral-200" />
      <div className="mt-6 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-[280px_1fr]">
        <div className="h-96 rounded-2xl bg-neutral-100" />
        <div className="grid gap-5 sm:grid-cols-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i}>
              <div className="aspect-[4/3] rounded-2xl bg-neutral-200" />
              <div className="mt-3 h-4 w-3/4 rounded bg-neutral-200" />
              <div className="mt-2 h-4 w-1/2 rounded bg-neutral-100" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <Suspense fallback={<SearchFallback />}>
        <SearchPanel />
      </Suspense>
    </div>
  );
}
