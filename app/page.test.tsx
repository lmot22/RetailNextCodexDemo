import { render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Home from "@/app/page";
import * as homepageFeeds from "@/lib/homepage-feeds";

vi.mock("@/providers/cart-provider", () => ({
  useCart: () => ({
    addProduct: vi.fn(),
  }),
}));

describe("Home page rails", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders hero links and both homepage rails", async () => {
    const ui = await Home({
      searchParams: Promise.resolve({}),
    });

    render(ui);

    expect(
      screen.getByRole("heading", {
        name: "Elevated essentials built for the everyday wardrobe.",
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Shop New Arrivals" })).toHaveAttribute(
      "href",
      "#new-arrivals",
    );
    expect(screen.getByRole("link", { name: "View Trending Now" })).toHaveAttribute(
      "href",
      "#trending-now",
    );
    expect(screen.getByRole("heading", { name: "New Arrivals" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Trending Now" })).toBeInTheDocument();
    expect(screen.getByText("Free shipping over $75")).toBeInTheDocument();
  });

  it("shows the catalog empty-state banner when search filtering removes all products", async () => {
    const ui = await Home({
      searchParams: Promise.resolve({
        category: "pants",
        q: "query-that-will-never-match",
      }),
    });

    render(ui);

    expect(
      screen.getByText(
        "No products match your current selection. Try clearing search or choosing another category.",
      ),
    ).toBeInTheDocument();
  });

  it("keeps the rest of the page rendering when trending selection fails", async () => {
    vi.spyOn(homepageFeeds, "getTrendingNowFeed").mockImplementation(() => {
      throw new Error("trending failed");
    });

    const ui = await Home({
      searchParams: Promise.resolve({}),
    });

    render(ui);

    expect(screen.getByRole("heading", { name: "New Arrivals" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Trending Now" })).toBeInTheDocument();

    const trendingSection = screen
      .getByRole("heading", { name: "Trending Now" })
      .closest("section");
    expect(trendingSection).not.toBeNull();
    expect(
      within(trendingSection as HTMLElement).getByText(
        "No products match this selection yet.",
      ),
    ).toBeInTheDocument();
  });

  it("keeps the rest of the page rendering when new-arrivals selection fails", async () => {
    vi.spyOn(homepageFeeds, "getNewArrivalsFeed").mockImplementation(() => {
      throw new Error("new arrivals failed");
    });

    const ui = await Home({
      searchParams: Promise.resolve({}),
    });

    render(ui);

    expect(screen.getByRole("heading", { name: "New Arrivals" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Trending Now" })).toBeInTheDocument();

    const newArrivalsSection = screen
      .getByRole("heading", { name: "New Arrivals" })
      .closest("section");
    expect(newArrivalsSection).not.toBeNull();
    expect(
      within(newArrivalsSection as HTMLElement).getByText(
        "No products match this selection yet.",
      ),
    ).toBeInTheDocument();
  });
});
