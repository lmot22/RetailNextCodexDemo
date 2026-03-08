import { HeroBanner } from "@/components/hero-banner";
import { NewArrivalsTrendingModule } from "@/components/new-arrivals-trending-module";
import { TrustStrip } from "@/components/trust-strip";
import {
  getNewArrivalsFeed,
  getTrendingNowFeed,
} from "@/lib/homepage-feeds";
import { getFilteredProducts } from "@/lib/products";
import type {
  Category,
  NewArrivalsFeedItem,
  Product,
  TrendingNowFeedItem,
} from "@/lib/types";

type HomePageProps = {
  searchParams?: Promise<{
    category?: string | string[];
    q?: string | string[];
  }>;
};

function parseCategory(category: string | string[] | undefined): Category {
  const value = Array.isArray(category) ? category[0] : category;

  if (value === "t-shirt" || value === "pants" || value === "sweatshirt") {
    return value;
  }

  return "all";
}

function parseSearchQuery(query: string | string[] | undefined): string {
  const value = Array.isArray(query) ? query[0] : query;

  return value?.trim() ?? "";
}

function dedupeProductsById(items: Product[]): Product[] {
  const seenIds = new Set<string>();

  return items.filter((product) => {
    const normalizedId =
      typeof product.id === "string" ? product.id.trim() : "";

    if (!normalizedId) {
      return true;
    }

    if (seenIds.has(normalizedId)) {
      return false;
    }

    seenIds.add(normalizedId);
    return true;
  });
}

function safelySelectProducts(select: () => Product[]): Product[] {
  try {
    return dedupeProductsById(select());
  } catch {
    return [];
  }
}

function safelySelectNewArrivals(
  select: () => NewArrivalsFeedItem[],
): NewArrivalsFeedItem[] {
  try {
    return select();
  } catch {
    return [];
  }
}

function safelySelectTrendingNow(
  select: () => TrendingNowFeedItem[],
): TrendingNowFeedItem[] {
  try {
    return select();
  } catch {
    return [];
  }
}

export default async function Home({ searchParams }: HomePageProps) {
  const params = (await searchParams) ?? {};
  const selectedCategory = parseCategory(params.category);
  const searchQuery = parseSearchQuery(params.q);

  const filteredProducts = safelySelectProducts(() =>
    getFilteredProducts({
      category: selectedCategory,
      query: searchQuery,
    }),
  );
  const newArrivals = safelySelectNewArrivals(() =>
    getNewArrivalsFeed({
      category: selectedCategory,
      limit: 6,
      sortBy: "dateAdded",
      sortDirection: "desc",
    }),
  );
  const trendingNow = safelySelectTrendingNow(() =>
    getTrendingNowFeed({
      category: selectedCategory,
      limit: 6,
    }),
  );

  return (
    <div className="page-shell space-y-8 pt-7 md:space-y-12 md:pt-10">
      <HeroBanner category={selectedCategory} searchQuery={searchQuery} />

      {filteredProducts.length === 0 ? (
        <section
          aria-live="polite"
          className="surface-panel p-8 text-sm leading-7 text-[var(--ink)]/75"
        >
          No products match your current selection. Try clearing search or choosing
          another category.
        </section>
      ) : null}

      <NewArrivalsTrendingModule
        newArrivalItems={newArrivals}
        trendingNowItems={trendingNow}
      />
      <TrustStrip />
    </div>
  );
}
