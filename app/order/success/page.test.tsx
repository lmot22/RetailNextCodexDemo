import { act, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import OrderSuccessPage from "@/app/order/success/page";
import { buildOrderSnapshot, createCartLine, saveOrderSnapshot } from "@/lib/cart";
import { products } from "@/lib/products";

const shipping = {
  fullName: "Alex Example",
  address: "123 Sample Street",
  city: "Demo City",
  state: "CA",
  zipCode: "99999",
};

describe("OrderSuccessPage", () => {
  it("updates when a new order snapshot is saved while mounted", async () => {
    render(<OrderSuccessPage />);

    expect(
      screen.getByRole("heading", { name: "No recent mock order." }),
    ).toBeInTheDocument();

    act(() => {
      const order = buildOrderSnapshot([createCartLine(products[0].id)], shipping);
      saveOrderSnapshot(order);
    });

    expect(
      await screen.findByRole("heading", { name: "Purchase complete." }),
    ).toBeInTheDocument();
  });
});
