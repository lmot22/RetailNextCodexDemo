import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { NewArrivalsFeedShell } from "@/components/new-arrivals-feed-shell";
import { products } from "@/lib/products";
import type { NewArrivalsFeedItem } from "@/lib/types";

const addProductMock = vi.fn();

vi.mock("@/providers/cart-provider", () => ({
  useCart: () => ({
    addProduct: addProductMock,
  }),
}));

function buildItem(
  productIndex: number,
  dateAdded: string,
  availableUnits = 20,
): NewArrivalsFeedItem {
  const product = products[productIndex];

  return {
    product,
    inventory: {
      productId: product.id,
      dateAdded,
      availableUnits,
      intakeSource: "new-intake",
    },
  };
}

describe("NewArrivalsFeedShell", () => {
  it("sorts by date-added descending by default", () => {
    const items: NewArrivalsFeedItem[] = [
      buildItem(0, "2026-03-01T00:00:00.000Z"),
      buildItem(3, "2026-03-06T00:00:00.000Z"),
      buildItem(6, "2026-03-03T00:00:00.000Z"),
    ];

    render(<NewArrivalsFeedShell items={items} />);

    const list = screen.getByRole("list", { name: "New Arrivals products" });
    const names = within(list)
      .getAllByRole("heading", { level: 3 })
      .map((heading) => heading.textContent);

    expect(names).toEqual([
      "Tailored Utility Pant",
      "Soft Fleece Crew",
      "Essential Tee",
    ]);
  });

  it("supports category + ascending order changes from the controls", () => {
    const items: NewArrivalsFeedItem[] = [
      buildItem(0, "2026-03-03T00:00:00.000Z"),
      buildItem(3, "2026-03-01T00:00:00.000Z"),
      buildItem(6, "2026-03-02T00:00:00.000Z"),
    ];

    render(<NewArrivalsFeedShell items={items} />);

    fireEvent.change(screen.getByLabelText("Sort"), {
      target: { value: "category" },
    });
    fireEvent.change(screen.getByLabelText("Order"), {
      target: { value: "asc" },
    });

    const list = screen.getByRole("list", { name: "New Arrivals products" });
    const names = within(list)
      .getAllByRole("heading", { level: 3 })
      .map((heading) => heading.textContent);

    expect(names).toEqual([
      "Tailored Utility Pant",
      "Soft Fleece Crew",
      "Essential Tee",
    ]);
  });
});
