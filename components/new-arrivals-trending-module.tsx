import { NewArrivalsFeedShell } from "@/components/new-arrivals-feed-shell";
import { TrendingNowFeedShell } from "@/components/trending-now-feed-shell";
import type { NewArrivalsFeedItem, TrendingNowFeedItem } from "@/lib/types";

export function NewArrivalsTrendingModule({
  newArrivalItems,
  trendingNowItems,
}: {
  newArrivalItems: NewArrivalsFeedItem[];
  trendingNowItems: TrendingNowFeedItem[];
}) {
  return (
    <section aria-labelledby="new-arrivals-trending-module-title" className="space-y-6">
      <div>
        <h2
          className="mt-2 text-[1.6rem] tracking-[-0.03em] md:text-[1.9rem]"
          id="new-arrivals-trending-module-title"
        >
          New Arrivals + Trending Now
        </h2>
      </div>

      <NewArrivalsFeedShell items={newArrivalItems} />
      <TrendingNowFeedShell items={trendingNowItems} />
    </section>
  );
}
