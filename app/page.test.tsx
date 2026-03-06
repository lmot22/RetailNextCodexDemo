import { render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Home from "@/app/page";
import * as productSelectors from "@/lib/products";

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
    expect(screen.getByRole("link", { name: "View Trending" })).toHaveAttribute(
      "href",
      "#trending",
    );
    expect(screen.getByRole("heading", { name: "New Arrivals" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Trending" })).toBeInTheDocument();
  });

  it("shows empty states when search filtering removes all products", async () => {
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
    expect(screen.getAllByText("No products match this selection yet.")).toHaveLength(2);
  });

  it("keeps the rest of the page rendering when trending selection fails", async () => {
    vi.spyOn(productSelectors, "getTrendingProducts").mockImplementation(() => {
      throw new Error("trending failed");
    });

    const ui = await Home({
      searchParams: Promise.resolve({}),
    });

    render(ui);

    expect(screen.getByRole("heading", { name: "New Arrivals" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Trending" })).toBeInTheDocument();

    const trendingSection = screen.getByRole("heading", { name: "Trending" }).closest("section");
    expect(trendingSection).not.toBeNull();
    expect(within(trendingSection as HTMLElement).getByText("No products match this selection yet.")).toBeInTheDocument();
  });

  it("deduplicates repeated products in homepage selector results", async () => {
    vi.spyOn(productSelectors, "getNewArrivals").mockReturnValue([
      productSelectors.products[0],
      { ...productSelectors.products[0] },
      productSelectors.products[1],
    ]);

    const ui = await Home({
      searchParams: Promise.resolve({}),
    });

    render(ui);

    const newArrivalsList = screen.getByRole("list", { name: "New Arrivals products" });
    expect(within(newArrivalsList).getAllByRole("listitem")).toHaveLength(2);
  });
});
