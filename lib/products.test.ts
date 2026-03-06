import { describe, expect, it } from "vitest";
import {
  getFilteredProducts,
  getNewArrivals,
  getProductsByCategory,
  getTrendingProducts,
  products,
} from "@/lib/products";

describe("getProductsByCategory", () => {
  it("returns the full catalog for all", () => {
    expect(getProductsByCategory("all")).toHaveLength(products.length);
  });

  it("returns only t-shirts", () => {
    const results = getProductsByCategory("t-shirt");

    expect(results).toHaveLength(3);
    expect(results.every((product) => product.category === "t-shirt")).toBe(true);
  });

  it("returns only pants", () => {
    const results = getProductsByCategory("pants");

    expect(results).toHaveLength(3);
    expect(results.every((product) => product.category === "pants")).toBe(true);
  });

  it("returns only sweatshirts", () => {
    const results = getProductsByCategory("sweatshirt");

    expect(results).toHaveLength(3);
    expect(results.every((product) => product.category === "sweatshirt")).toBe(
      true,
    );
  });
});

describe("landing page product selections", () => {
  it("derives new arrivals from newest catalog entries", () => {
    const arrivals = getNewArrivals({ limit: 3 });

    expect(arrivals.map((product) => product.id)).toEqual([
      "prod-loft-hoodie",
      "prod-ridge-quarter-zip",
      "prod-soft-fleece-crew",
    ]);
  });

  it("applies category and query filters consistently", () => {
    const filtered = getFilteredProducts({ category: "pants", query: "cargo" });

    expect(filtered.map((product) => product.id)).toEqual([
      "prod-coast-cargo-pant",
    ]);
    expect(getNewArrivals({ category: "pants", query: "cargo", limit: 2 })).toEqual(
      filtered,
    );
    expect(getTrendingProducts({ category: "pants", query: "cargo", limit: 2 })).toEqual(
      filtered,
    );
  });

  it("returns a deterministic trending ranking", () => {
    const trending = getTrendingProducts({ limit: 4 });

    expect(trending.map((product) => product.id)).toEqual([
      "prod-coast-cargo-pant",
      "prod-commuter-pleated-trouser",
      "prod-tailored-utility-pant",
      "prod-loft-hoodie",
    ]);
  });

  it("normalizes query input and supports empty matches", () => {
    expect(getFilteredProducts({ query: "   CARGO  " }).map((product) => product.id)).toEqual(
      ["prod-coast-cargo-pant"],
    );
    expect(getNewArrivals({ query: "does-not-exist" })).toEqual([]);
    expect(getTrendingProducts({ query: "does-not-exist" })).toEqual([]);
  });

  it("coerces invalid rail limits to safe defaults", () => {
    expect(getNewArrivals({ limit: -3 })).toHaveLength(1);
    expect(getTrendingProducts({ limit: Number.NaN })).toHaveLength(6);
  });
});
