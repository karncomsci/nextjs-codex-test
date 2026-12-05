import Link from "next/link";

export default function AttractionNotFound() {
  return (
    <section className="rounded-xl border border-[#d9ded7] bg-white px-5 py-8 sm:px-9">
      <h1 className="mb-3 font-serif text-4xl">Attraction not found</h1>
      <p className="mb-5 text-[#425a52]">This attraction is unavailable.</p>
      <Link href="/" className="font-semibold text-[#25634e] underline underline-offset-4">
        Browse all attractions
      </Link>
    </section>
  );
}
