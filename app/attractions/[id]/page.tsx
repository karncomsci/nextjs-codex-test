import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { attractionMapUrl, attractionsUrl, type Attraction } from "../data";

type AttractionResponse =
  | { status: "ok"; attraction: Attraction }
  | { status: "error"; message: string };

async function AttractionDetails({ params }: Pick<PageProps<"/attractions/[id]">, "params">) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id)) {
    notFound();
  }

  await connection();
  let attraction: Attraction | undefined;

  try {
    const response = await fetch(`${attractionsUrl.replace(/\/$/, "")}/${id}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    if (response.status !== 404) {
      if (!response.ok) {
        throw new Error(`Attractions API returned HTTP ${response.status}`);
      }

      const data: AttractionResponse = await response.json();
      if (data.status === "ok" && data.attraction) {
        attraction = data.attraction;
      } else if (data.status !== "error") {
        throw new Error("Attractions API did not return an attraction");
      }
    }
  } catch (error) {
    console.error("Could not load attraction details", error);
    return (
      <p className="rounded-xl border border-[#d9ded7] bg-white px-5 py-4 text-[#425a52]">
        Could not load attraction details. Refresh the page to try again.
      </p>
    );
  }

  if (!attraction) {
    notFound();
  }

  return (
    <article className="overflow-hidden rounded-2xl border border-[#d9ded7] bg-white">
      <div className="relative aspect-[4/3] bg-[#dce6de] sm:aspect-[16/9]">
        <Image src={attraction.coverimage} alt="" fill unoptimized className="object-cover" />
      </div>
      <div className="space-y-5 px-5 py-7 sm:px-9 sm:py-9">
        <h1 className="font-serif text-4xl leading-tight tracking-tight sm:text-6xl">
          {attraction.name}
        </h1>
        <p className="max-w-prose text-lg leading-relaxed text-[#425a52]">
          {attraction.detail}
        </p>
        <div className="border-t border-[#d9ded7] pt-5">
          <p className="mb-2 text-sm text-[#425a52]">
            Coordinates: {attraction.latitude}, {attraction.longitude}
          </p>
          <a
            href={attractionMapUrl(attraction)}
            className="font-semibold text-[#25634e] underline underline-offset-4"
          >
            View on Google Maps <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function AttractionPage({ params }: PageProps<"/attractions/[id]">) {
  return (
    <main className="min-h-screen bg-[#f5f4ee] font-sans text-[#18342e]">
      <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8 lg:py-14">
        <Link href="/" className="mb-6 inline-block font-semibold text-[#25634e] hover:underline">
          <span aria-hidden="true">← </span>All attractions
        </Link>
        <Suspense fallback={<p role="status">Loading attraction…</p>}>
          <AttractionDetails params={params} />
        </Suspense>
      </div>
    </main>
  );
}
