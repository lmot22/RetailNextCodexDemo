"use client";

import { useMemo, useState } from "react";
import { ProductRail } from "@/components/product-rail";
import { sortNewArrivalsFeedItems } from "@/lib/homepage-feeds";
import type {
  FeedSortDirection,
  NewArrivalsFeedItem,
  NewArrivalsSortBy,
} from "@/lib/types";

const sortByOptions: Array<{ value: NewArrivalsSortBy; label: string }> = [
  { value: "dateAdded", label: "Date added" },
  { value: "category", label: "Category" },
];

const sortDirectionOptions: Array<{ value: FeedSortDirection; label: string }> = [
  { value: "desc", label: "Descending" },
  { value: "asc", label: "Ascending" },
];

export function NewArrivalsFeedShell({
  items,
  initialSortBy = "dateAdded",
  initialSortDirection = "desc",
}: {
  items: NewArrivalsFeedItem[];
  initialSortBy?: NewArrivalsSortBy;
  initialSortDirection?: FeedSortDirection;
}) {
  const [sortBy, setSortBy] = useState<NewArrivalsSortBy>(initialSortBy);
  const [sortDirection, setSortDirection] = useState<FeedSortDirection>(
    initialSortDirection,
  );

  const sortedProducts = useMemo(
    () =>
      sortNewArrivalsFeedItems(items, {
        sortBy,
        sortDirection,
      }).map((item) => item.product),
    [items, sortBy, sortDirection],
  );

  return (
    <section aria-label="New Arrivals controls" className="space-y-4">
      <div className="surface-panel flex flex-wrap items-end justify-between gap-3 p-4 md:p-5">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <label className="pill-control px-3 py-2" htmlFor="new-arrivals-sort-by">
            <span>Sort</span>
            <select
              className="bg-transparent text-[var(--ink)] focus:outline-none"
              id="new-arrivals-sort-by"
              onChange={(event) => {
                setSortBy(event.target.value as NewArrivalsSortBy);
              }}
              value={sortBy}
            >
              {sortByOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="pill-control px-3 py-2" htmlFor="new-arrivals-sort-direction">
            <span>Order</span>
            <select
              className="bg-transparent text-[var(--ink)] focus:outline-none"
              id="new-arrivals-sort-direction"
              onChange={(event) => {
                setSortDirection(event.target.value as FeedSortDirection);
              }}
              value={sortDirection}
            >
              {sortDirectionOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <ProductRail
        description="Products added to inventory in the last 30 days, sortable by category and date added."
        id="new-arrivals"
        products={sortedProducts}
        title="New Arrivals"
      />
    </section>
  );
}
