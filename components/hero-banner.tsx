import Link from "next/link";
import Image from "next/image";
import type { Category } from "@/lib/types";

const categoryLabel: Record<Category, string> = {
  all: "All",
  "t-shirt": "Tees",
  pants: "Pants",
  sweatshirt: "Sweatshirts",
};

export function HeroBanner({
  category,
  searchQuery,
}: {
  category: Category;
  searchQuery: string;
}) {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[#f7f6f2]"
      id="spring-drop"
    >
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-b from-[#dbe7ef] via-[#e6eef3] to-[#edf2f5]"
      />
      <div
        aria-hidden="true"
        className="absolute left-[8%] top-[8%] h-[38%] w-[46%] rounded-full bg-white/30 blur-[40px]"
      />
      <div
        aria-hidden="true"
        className="absolute left-[18%] top-[42%] h-[34%] w-[42%] rounded-full bg-[#d9e6ef]/60 blur-[52px]"
      />
      <div aria-hidden="true" className="absolute inset-y-0 right-0 w-1/2">
        <Image
          alt=""
          className="h-full w-full object-cover object-[58%_24%] md:object-[56%_22%]"
          fill
          priority
          sizes="50vw"
          src="/campaign/spring-campaign-2026.webp"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 w-px bg-white/55"
      />

      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1/2 bg-[radial-gradient(circle_at_14%_14%,rgba(255,255,255,0.44),rgba(255,255,255,0.24)_58%,rgba(255,255,255,0.12)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-[34%] w-[16%] bg-gradient-to-r from-white/0 to-white/56"
      />
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1/2 bg-[#edf3f8]/28" />

      <div className="relative z-10 p-7 md:w-1/2 md:p-12">
        <p className="meta-kicker">RetailNext | Spring Drop 2026</p>
        <h1
          className="font-display mt-4 max-w-[14ch] text-[2.4rem] leading-[0.95] tracking-[-0.04em] md:text-[3.5rem]"
          id="hero-title"
        >
          Elevated essentials built for the everyday wardrobe.
        </h1>
        <p className="mt-5 max-w-[56ch] text-sm leading-7 text-[var(--ink)]/78 md:text-[0.98rem]">
          Curated apparel with premium silhouettes, versatile fabrics, and clean styling to
          make fast outfit building effortless.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3.5">
          <Link
            className="pill-control primary-pill px-5 py-3 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
            href="#new-arrivals"
          >
            Shop New Arrivals
          </Link>
          <Link
            className="pill-control px-5 py-3 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
            href="#trending-now"
          >
            View Trending Now
          </Link>
        </div>

        <p className="mt-6 text-xs tracking-[0.01em] text-[var(--ink)]/65">
          Browsing {categoryLabel[category]}
          {searchQuery ? ` for "${searchQuery}"` : ""}
        </p>
      </div>
    </section>
  );
}
