import { describe, expect, it } from "vitest";
import {
  calculateTrendingNowScore,
  getNewArrivalsFeed,
  getTrendingNowFeed,
  NEW_ARRIVALS_WINDOW_DAYS,
} from "@/lib/homepage-feeds";
import type { ProductVelocitySnapshot } from "@/lib/types";

const fixedNow = new Date("2026-03-07T12:00:00.000Z");
const dayInMs = 1000 * 60 * 60 * 24;

describe("getNewArrivalsFeed", () => {
  it("only returns inventory items added in the last 30 days", () => {
    const items = getNewArrivalsFeed({
      now: fixedNow,
      limit: 12,
      sortBy: "dateAdded",
      sortDirection: "desc",
    });

    const cutoff = fixedNow.getTime() - NEW_ARRIVALS_WINDOW_DAYS * dayInMs;

    expect(items.length).toBeGreaterThan(0);
    expect(
      items.every((item) => Date.parse(item.inventory.dateAdded) >= cutoff),
    ).toBe(true);
  });

  it("supports sorting by category and ascending order", () => {
    const items = getNewArrivalsFeed({
      now: fixedNow,
      sortBy: "category",
      sortDirection: "asc",
      limit: 12,
    });

    const categoryOrder = items.map((item) => item.product.category);

    expect(categoryOrder).toEqual([...categoryOrder].sort());
  });

  it("applies category filtering", () => {
    const items = getNewArrivalsFeed({
      now: fixedNow,
      category: "pants",
      limit: 12,
    });

    expect(items.length).toBeGreaterThan(0);
    expect(items.every((item) => item.product.category === "pants")).toBe(true);
  });
});

describe("getTrendingNowFeed", () => {
  it("ranks products by placeholder score in descending order", () => {
    const items = getTrendingNowFeed({
      now: fixedNow,
      limit: 8,
      windowHours: 72,
    });

    expect(items.length).toBe(8);

    for (let index = 1; index < items.length; index += 1) {
      expect(items[index - 1].rankingScore).toBeGreaterThanOrEqual(
        items[index].rankingScore,
      );
    }
  });

  it("supports category filtering for trending results", () => {
    const items = getTrendingNowFeed({
      now: fixedNow,
      category: "sweatshirt",
      limit: 8,
    });

    expect(items.length).toBeGreaterThan(0);
    expect(items.every((item) => item.product.category === "sweatshirt")).toBe(
      true,
    );
  });
});

describe("calculateTrendingNowScore", () => {
  it("favors higher view and add-to-cart velocity", () => {
    const slowerSnapshot: ProductVelocitySnapshot = {
      productId: "prod-essential-tee",
      windowHours: 72,
      viewEvents: 300,
      addToCartEvents: 30,
      sampledAt: fixedNow.toISOString(),
    };

    const fasterSnapshot: ProductVelocitySnapshot = {
      ...slowerSnapshot,
      viewEvents: 450,
      addToCartEvents: 60,
    };

    expect(calculateTrendingNowScore(fasterSnapshot)).toBeGreaterThan(
      calculateTrendingNowScore(slowerSnapshot),
    );
  });
});
