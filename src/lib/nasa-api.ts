import type { ApodEntry } from "./types";

const BASE_URL = "https://api.nasa.gov/planetary/apod";

function apiKey(): string {
  return process.env.NASA_API_KEY ?? "DEMO_KEY";
}

export async function fetchToday(): Promise<ApodEntry> {
  const res = await fetch(`${BASE_URL}?api_key=${apiKey()}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`NASA API error: ${res.status}`);
  return res.json();
}

export async function fetchByDate(date: string): Promise<ApodEntry> {
  const res = await fetch(`${BASE_URL}?api_key=${apiKey()}&date=${date}`, {
    next: { revalidate: 86400 },
  });
  if (!res.ok) throw new Error(`NASA API error: ${res.status}`);
  return res.json();
}

export async function fetchRange(
  startDate: string,
  endDate: string
): Promise<ApodEntry[]> {
  const res = await fetch(
    `${BASE_URL}?api_key=${apiKey()}&start_date=${startDate}&end_date=${endDate}`,
    { next: { revalidate: 3600 } }
  );
  if (!res.ok) throw new Error(`NASA API error: ${res.status}`);
  return res.json();
}

export async function fetchRandom(count: number): Promise<ApodEntry[]> {
  const res = await fetch(
    `${BASE_URL}?api_key=${apiKey()}&count=${count}`,
    { next: { revalidate: 3600 } }
  );
  if (!res.ok) throw new Error(`NASA API error: ${res.status}`);
  return res.json();
}
