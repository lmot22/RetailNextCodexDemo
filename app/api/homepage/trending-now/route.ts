import { NextRequest, NextResponse } from "next/server";
import {
  getTrendingNowFeed,
  TRENDING_WINDOW_HOURS,
} from "@/lib/homepage-feeds";
import type { Category } from "@/lib/types";

function parseCategory(value: string | null): Category {
  if (value === "t-shirt" || value === "pants" || value === "sweatshirt") {
    return value;
  }

  return "all";
}

function parsePositiveInteger(value: string | null): number | undefined {
  if (!value) {
    return undefined;
  }

  const parsed = Number.parseInt(value, 10);

  if (Number.isNaN(parsed) || parsed <= 0) {
    return undefined;
  }

  return parsed;
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const category = parseCategory(searchParams.get("category"));
  const limit = parsePositiveInteger(searchParams.get("limit"));
  const windowHours = parsePositiveInteger(searchParams.get("windowHours"));

  const items = getTrendingNowFeed({
    category,
    limit,
    windowHours,
  });

  return NextResponse.json({
    feed: "trending-now",
    windowHours: windowHours ?? TRENDING_WINDOW_HOURS,
    category,
    count: items.length,
    items,
  });
}
