import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ProductRail } from "@/components/product-rail";
import { products } from "@/lib/products";
import type { Product } from "@/lib/types";

const addProductMock = vi.fn();

vi.mock("@/providers/cart-provider", () => ({
  useCart: () => ({
    addProduct: addProductMock,
  }),
}));

describe("ProductRail", () => {
  beforeEach(() => {
    addProductMock.mockReset();
  });

  it("renders an empty-state panel when no products are available", () => {
    render(
      <ProductRail
        description="Latest releases"
        id="new-arrivals"
        products={[]}
        title="New Arrivals"
      />,
    );

    expect(screen.getByText("No products match this selection yet.")).toBeInTheDocument();
  });

  it("adds a product to the cart when quick add is clicked", () => {
    render(
      <ProductRail
        description="Latest releases"
        id="new-arrivals"
        products={[products[0]]}
        title="New Arrivals"
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /quick add essential tee/i }));

    expect(addProductMock).toHaveBeenCalledWith(products[0].id);
    expect(addProductMock).toHaveBeenCalledTimes(1);
  });

  it("deduplicates duplicate product ids within the same rail", () => {
    const duplicate = { ...products[0] };

    render(
      <ProductRail
        description="Latest releases"
        id="new-arrivals"
        products={[products[0], duplicate]}
        title="New Arrivals"
      />,
    );

    const list = screen.getByRole("list", { name: "New Arrivals products" });
    expect(within(list).getAllByRole("listitem")).toHaveLength(1);
  });

  it("falls back to placeholder artwork when an image fails to load", () => {
    render(
      <ProductRail
        description="Latest releases"
        id="new-arrivals"
        products={[products[0]]}
        title="New Arrivals"
      />,
    );

    fireEvent.error(
      screen.getByRole("img", {
        name: "A soft white t-shirt against a light gray studio background.",
      }),
    );

    expect(
      screen.getByLabelText("Essential Tee placeholder artwork"),
    ).toBeInTheDocument();
  });

  it("uses safe fallbacks for partial product data and prevents quick-add for out-of-stock items", () => {
    const partialProduct = {
      ...products[0],
      id: "prod-partial",
      slug: "",
      name: "",
      collectionLabel: "",
      priceCents: Number.NaN,
      imageSrc: "",
      alt: "",
      inStock: false,
      swatches: [],
    } as Product;

    render(
      <ProductRail
        description="Latest releases"
        id="new-arrivals"
        products={[partialProduct]}
        title="New Arrivals"
      />,
    );

    expect(screen.getByText("Untitled product")).toBeInTheDocument();
    expect(screen.getByText("Catalog item")).toBeInTheDocument();
    expect(screen.getByText("Price unavailable")).toBeInTheDocument();
    expect(screen.getByLabelText("Untitled product placeholder artwork")).toBeInTheDocument();

    const outOfStockButton = screen.getByRole("button", {
      name: "Out of stock Untitled product",
    });
    expect(outOfStockButton).toBeDisabled();

    fireEvent.click(outOfStockButton);
    expect(addProductMock).not.toHaveBeenCalled();

    const detailLink = screen.getByRole("link", { name: "View details" });
    expect(detailLink).toHaveAttribute("href", "#");
    expect(detailLink).toHaveAttribute("aria-disabled", "true");
  });

  it("renders very long product names without breaking quick-add behavior", () => {
    const longNameProduct = {
      ...products[0],
      id: "prod-long-name",
      name: "Studio Capsule Signature Oversized Layering Tee With Extended Name Variant For Visual Stress Testing",
    } as Product;

    render(
      <ProductRail
        description="Latest releases"
        id="new-arrivals"
        products={[longNameProduct]}
        title="New Arrivals"
      />,
    );

    expect(
      screen.getByRole("heading", {
        name: longNameProduct.name,
      }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /quick add studio capsule/i }));

    expect(addProductMock).toHaveBeenCalledWith(longNameProduct.id);
  });
});
