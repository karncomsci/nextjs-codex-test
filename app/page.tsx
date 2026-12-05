import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";

import { attractionMapUrl, attractionsUrl, type Attraction } from "./attractions/data";

async function Attractions() {
  await connection();
  let attractions: Attraction[];

  try {
    const response = await fetch(attractionsUrl, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      throw new Error(`Attractions API returned HTTP ${response.status}`);
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
      throw new Error("Attractions API did not return a list");
    }
    attractions = data;
  } catch (error) {
    console.error("Could not load attractions", error);
    return (
      <p className="rounded-xl border border-[#d9ded7] bg-white px-5 py-4 leading-relaxed text-[#425a52]">
        Could not load attractions. Refresh the page to try again.
      </p>
    );
  }

  if (attractions.length === 0) {
    return <p className="rounded-xl border border-[#d9ded7] bg-white px-5 py-4 leading-relaxed text-[#425a52]">No attractions are available yet.</p>;
  }

  return (
    <ul className="grid list-none grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {attractions.map((attraction) => (
        <li className="flex flex-col overflow-hidden rounded-2xl border border-[#d9ded7] bg-white" key={attraction.id}>
          <Link
            href={`/attractions/${attraction.id}`}
            className="group block focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#25634e]"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#dce6de]">
              <Image src={attraction.coverimage} alt="" fill unoptimized className="object-cover" />
            </div>
            <h2 className="px-5 pt-5 font-serif text-2xl leading-tight group-hover:underline">
              {attraction.name}
            </h2>
          </Link>
          <div className="flex flex-1 flex-col gap-3 px-5 pt-3 pb-5">
            <p className="leading-relaxed text-[#425a52]">{attraction.detail}</p>
            <a
              className="mt-auto self-start pt-2 text-sm font-semibold text-[#25634e] underline-offset-4 hover:underline focus-visible:underline"
              href={attractionMapUrl(attraction)}
              aria-label={`View ${attraction.name} on Google Maps`}
            >
              {attraction.latitude}, {attraction.longitude} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f4ee] font-sans text-[#18342e]">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12 lg:py-14">
        <header className="mb-8 border-b border-[#c9d1c9] pb-7 pt-3 sm:pb-9">
          <h1 className="font-serif text-5xl leading-none tracking-tight sm:text-6xl lg:text-8xl">Explore attractions</h1>
        </header>
        <Suspense
          fallback={<p className="rounded-xl border border-[#d9ded7] bg-white px-5 py-4 leading-relaxed text-[#425a52]" role="status">Loading attractions…</p>}
        >
          <Attractions />
        </Suspense>
      </div>
    </main>
  );
}
