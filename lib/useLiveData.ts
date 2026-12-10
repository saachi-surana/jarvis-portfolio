"use client";

import { useEffect, useState } from "react";

// Fetches one of our cached API routes once (client side; the page itself is
// static). Returns null until loaded or if the route reports ok: false.
const cache = new Map<string, Promise<unknown>>();

export function useLiveData<T extends { ok: boolean }>(path: string): T | null {
  const [data, setData] = useState<T | null>(null);
  useEffect(() => {
    let alive = true;
    if (!cache.has(path)) cache.set(path, fetch(path).then((r) => r.json()).catch(() => ({ ok: false })));
    (cache.get(path) as Promise<T>).then((d) => { if (alive && d?.ok) setData(d); });
    return () => { alive = false; };
  }, [path]);
  return data;
}

export interface WeatherData { ok: boolean; condition: string; tempF: number; humidity: number; pressureInHg: number; pressureHpa: number }
export interface GithubData { ok: boolean; repos: number; commitsWeek: number; prsWeek: number; streak: number }
