import { NextRequest, NextResponse } from "next/server";
import {
  getNewArrivalsFeed,
  NEW_ARRIVALS_WINDOW_DAYS,
} from "@/lib/homepage-feeds";
import type { Category, FeedSortDirection, NewArrivalsSortBy } from "@/lib/types";

function parseCategory(value: string | null): Category {
  if (value === "t-shirt" || value === "pants" || value === "sweatshirt") {
    return value;
  }

  return "all";
}

function parseSortBy(value: string | null): NewArrivalsSortBy {
  if (value === "category") {
    return value;
  }

  return "dateAdded";
}

function parseSortDirection(value: string | null): FeedSortDirection {
  if (value === "asc") {
    return value;
  }

  return "desc";
}

function parseLimit(value: string | null): number | undefined {
  if (!value) {
    return undefined;
  }

  const parsed = Number.parseInt(value, 10);

  if (Number.isNaN(parsed)) {
    return undefined;
  }

  return parsed;
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const category = parseCategory(searchParams.get("category"));
  const sortBy = parseSortBy(searchParams.get("sortBy"));
  const sortDirection = parseSortDirection(searchParams.get("sortDirection"));
  const limit = parseLimit(searchParams.get("limit"));

  const items = getNewArrivalsFeed({
    category,
    sortBy,
    sortDirection,
    limit,
  });

  return NextResponse.json({
    feed: "new-arrivals",
    windowDays: NEW_ARRIVALS_WINDOW_DAYS,
    category,
    sortBy,
    sortDirection,
    count: items.length,
    items,
  });
}
