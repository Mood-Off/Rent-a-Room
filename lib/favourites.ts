"use client";

import { useSyncExternalStore } from "react";

const KEY = "rentaroom:favourites";
const EMPTY: string[] = [];

let snapshot: string[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load(): string[] {
  if (typeof window === "undefined") return EMPTY;
  if (!loaded) {
    try {
      const raw = window.localStorage.getItem(KEY);
      snapshot = raw ? (JSON.parse(raw) as string[]) : EMPTY;
    } catch {
      snapshot = EMPTY;
    }
    loaded = true;
  }
  return snapshot;
}

function emit() {
  for (const l of listeners) l();
}

function persist(next: string[]) {
  snapshot = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // storage full or unavailable — keep in-memory only
  }
  emit();
}

function subscribe(cb: () => void): () => void {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getSnapshot(): string[] {
  return load();
}

function getServerSnapshot(): string[] {
  return EMPTY;
}

export function useFavourites(): string[] {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function isFavourite(id: string): boolean {
  return load().includes(id);
}

export function toggleFavourite(id: string): void {
  const current = load();
  persist(
    current.includes(id) ? current.filter((x) => x !== id) : [...current, id]
  );
}
