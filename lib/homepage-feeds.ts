import { products } from "@/lib/products";
import type {
  Category,
  FeedSortDirection,
  NewArrivalsFeedItem,
  NewArrivalsFeedOptions,
  NewArrivalsSortBy,
  Product,
  ProductInventorySnapshot,
  ProductVelocitySnapshot,
  TrendingNowFeedItem,
  TrendingNowFeedOptions,
} from "@/lib/types";

const DAY_IN_MS = 1000 * 60 * 60 * 24;
const HOUR_IN_MS = 1000 * 60 * 60;
const DEFAULT_LIMIT = 6;

export const NEW_ARRIVALS_WINDOW_DAYS = 30;
export const TRENDING_WINDOW_HOURS = 72;

const productsById = new Map(products.map((product) => [product.id, product]));

function resolveLimit(limit: number | undefined): number {
  if (!limit || Number.isNaN(limit)) {
    return DEFAULT_LIMIT;
  }

  return Math.max(1, Math.floor(limit));
}

function resolveSortBy(sortBy: NewArrivalsSortBy | undefined): NewArrivalsSortBy {
  if (sortBy === "category") {
    return sortBy;
  }

  return "dateAdded";
}

function resolveSortDirection(
  sortDirection: FeedSortDirection | undefined,
): FeedSortDirection {
  if (sortDirection === "asc") {
    return sortDirection;
  }

  return "desc";
}

function resolveWindowHours(windowHours: number | undefined): number {
  if (!windowHours || Number.isNaN(windowHours)) {
    return TRENDING_WINDOW_HOURS;
  }

  return Math.max(1, Math.floor(windowHours));
}

function parseTimestamp(value: string): number {
  const timestamp = Number.parseInt(String(Date.parse(value)), 10);

  return Number.isNaN(timestamp) ? 0 : timestamp;
}

function hashText(value: string): number {
  let hash = 0;

  for (const character of value) {
    hash = (hash * 33 + character.charCodeAt(0)) % 10007;
  }

  return hash;
}

function buildInventorySnapshots(now: Date): ProductInventorySnapshot[] {
  const nowTimestamp = now.getTime();

  return products.map((product, index) => {
    const daysAgo = (index * 4) % 45;
    const dateAdded = new Date(nowTimestamp - daysAgo * DAY_IN_MS).toISOString();

    return {
      productId: product.id,
      dateAdded,
      availableUnits: 12 + ((index + 5) * 11) % 70,
      intakeSource: daysAgo <= NEW_ARRIVALS_WINDOW_DAYS ? "new-intake" : "carryover-stock",
    };
  });
}

function buildVelocitySnapshots(
  now: Date,
  windowHours: number,
): ProductVelocitySnapshot[] {
  const snapshotHour = Math.floor(now.getTime() / HOUR_IN_MS);

  return products.map((product) => {
    const baseline = hashText(product.id);
    const views = 120 + ((baseline + snapshotHour) % 680);
    const addToCarts = 16 + ((hashText(product.name) + snapshotHour * 3) % 140);

    return {
      productId: product.id,
      windowHours,
      viewEvents: views,
      addToCartEvents: addToCarts,
      sampledAt: now.toISOString(),
    };
  });
}

function filterByCategory<T extends { product: Product }>(
  items: T[],
  category: Category,
): T[] {
  if (category === "all") {
    return items;
  }

  return items.filter((item) => item.product.category === category);
}

function compareWithDirection(
  leftValue: number | string,
  rightValue: number | string,
  sortDirection: FeedSortDirection,
): number {
  const baseComparison = leftValue > rightValue ? 1 : leftValue < rightValue ? -1 : 0;

  return sortDirection === "asc" ? baseComparison : baseComparison * -1;
}

export function sortNewArrivalsFeedItems(
  items: NewArrivalsFeedItem[],
  options: Pick<NewArrivalsFeedOptions, "sortBy" | "sortDirection"> = {},
): NewArrivalsFeedItem[] {
  const sortBy = resolveSortBy(options.sortBy);
  const sortDirection = resolveSortDirection(options.sortDirection);

  return [...items].sort((leftItem, rightItem) => {
    if (sortBy === "category") {
      const categoryComparison = compareWithDirection(
        leftItem.product.category,
        rightItem.product.category,
        sortDirection,
      );

      if (categoryComparison !== 0) {
        return categoryComparison;
      }
    }

    const dateComparison = compareWithDirection(
      parseTimestamp(leftItem.inventory.dateAdded),
      parseTimestamp(rightItem.inventory.dateAdded),
      sortDirection,
    );

    if (dateComparison !== 0) {
      return dateComparison;
    }

    return compareWithDirection(leftItem.product.id, rightItem.product.id, "asc");
  });
}

export function getNewArrivalsFeed(
  options: NewArrivalsFeedOptions = {},
): NewArrivalsFeedItem[] {
  const category = options.category ?? "all";
  const now = options.now ?? new Date();
  const cutoffTimestamp = now.getTime() - NEW_ARRIVALS_WINDOW_DAYS * DAY_IN_MS;
  const limit = resolveLimit(options.limit);

  const recentItems = buildInventorySnapshots(now)
    .filter((snapshot) => parseTimestamp(snapshot.dateAdded) >= cutoffTimestamp)
    .map((snapshot) => {
      const product = productsById.get(snapshot.productId);

      if (!product) {
        return null;
      }

      return {
        product,
        inventory: snapshot,
      } satisfies NewArrivalsFeedItem;
    })
    .filter((item): item is NewArrivalsFeedItem => item !== null);

  return sortNewArrivalsFeedItems(filterByCategory(recentItems, category), {
    sortBy: options.sortBy,
    sortDirection: options.sortDirection,
  }).slice(0, limit);
}

export function calculateTrendingNowScore(snapshot: ProductVelocitySnapshot): number {
  const viewVelocityPerHour = snapshot.viewEvents / snapshot.windowHours;
  const addToCartVelocityPerHour = snapshot.addToCartEvents / snapshot.windowHours;

  // Placeholder weighting until analytics calibrates a production scoring model.
  return Number((viewVelocityPerHour * 0.6 + addToCartVelocityPerHour * 0.4).toFixed(3));
}

export function rankTrendingNowItems(
  items: TrendingNowFeedItem[],
): TrendingNowFeedItem[] {
  return [...items].sort((leftItem, rightItem) => {
    if (rightItem.rankingScore !== leftItem.rankingScore) {
      return rightItem.rankingScore - leftItem.rankingScore;
    }

    if (
      rightItem.velocity.addToCartEvents !== leftItem.velocity.addToCartEvents
    ) {
      return rightItem.velocity.addToCartEvents - leftItem.velocity.addToCartEvents;
    }

    return leftItem.product.id.localeCompare(rightItem.product.id);
  });
}

export function getTrendingNowFeed(
  options: TrendingNowFeedOptions = {},
): TrendingNowFeedItem[] {
  const category = options.category ?? "all";
  const now = options.now ?? new Date();
  const windowHours = resolveWindowHours(options.windowHours);
  const limit = resolveLimit(options.limit);

  const items = buildVelocitySnapshots(now, windowHours)
    .map((snapshot) => {
      const product = productsById.get(snapshot.productId);

      if (!product) {
        return null;
      }

      return {
        product,
        velocity: snapshot,
        rankingScore: calculateTrendingNowScore(snapshot),
      } satisfies TrendingNowFeedItem;
    })
    .filter((item): item is TrendingNowFeedItem => item !== null);

  return rankTrendingNowItems(filterByCategory(items, category)).slice(0, limit);
}
