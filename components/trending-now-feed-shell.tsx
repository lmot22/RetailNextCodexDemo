import { ProductRail } from "@/components/product-rail";
import type { TrendingNowFeedItem } from "@/lib/types";

export function TrendingNowFeedShell({
  items,
}: {
  items: TrendingNowFeedItem[];
}) {
  const products = items.map((item) => item.product);

  return (
    <ProductRail
      description="Products with the highest blended view and add-to-cart velocity in the past 72 hours."
      id="trending-now"
      products={products}
      title="Trending Now"
    />
  );
}
