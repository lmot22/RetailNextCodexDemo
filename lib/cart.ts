import { products } from "@/lib/products";
import type {
  CartLine,
  CheckoutForm,
  OrderItem,
  OrderSnapshot,
  Product,
} from "@/lib/types";

export const CART_STORAGE_KEY = "retailnext-cart-lines";
export const LAST_ORDER_STORAGE_KEY = "retailnext-last-order";

let cachedOrderRawValue: string | null | undefined;
let cachedOrderSnapshot: OrderSnapshot | null = null;
const orderSnapshotListeners = new Set<() => void>();

export const DEFAULT_CHECKOUT_FORM: CheckoutForm = {
  fullName: "Alex Example",
  address: "123 Sample Street",
  city: "Demo City",
  state: "CA",
  zipCode: "99999",
};

export interface CartLineWithProduct extends CartLine {
  product: Product;
}

export interface CartState {
  hasHydrated: boolean;
  isOpen: boolean;
  lines: CartLine[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isOrderSnapshot(value: unknown): value is OrderSnapshot {
  if (!isRecord(value)) {
    return false;
  }

  const { orderId, items, shipping, subtotalCents, createdAt } = value;

  if (
    typeof orderId !== "string" ||
    !Array.isArray(items) ||
    !isRecord(shipping) ||
    typeof subtotalCents !== "number" ||
    typeof createdAt !== "string"
  ) {
    return false;
  }

  const hasValidShipping =
    typeof shipping.fullName === "string" &&
    typeof shipping.address === "string" &&
    typeof shipping.city === "string" &&
    typeof shipping.state === "string" &&
    typeof shipping.zipCode === "string";

  if (!hasValidShipping) {
    return false;
  }

  return items.every(
    (item) =>
      isRecord(item) &&
      typeof item.lineId === "string" &&
      typeof item.productId === "string" &&
      typeof item.name === "string" &&
      typeof item.collectionLabel === "string" &&
      typeof item.priceCents === "number" &&
      typeof item.imageSrc === "string",
  );
}

export type CartAction =
  | { type: "hydrate"; lines: CartLine[] }
  | { type: "open" }
  | { type: "close" }
  | { type: "add"; line: CartLine }
  | { type: "remove"; lineId: string }
  | { type: "clear" };

export const initialCartState: CartState = {
  hasHydrated: false,
  isOpen: false,
  lines: [],
};

function createLineId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `line-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function createOrderId(): string {
  return `RNX-${Math.floor(100000 + Math.random() * 900000)}`;
}

export function createCartLine(productId: Product["id"]): CartLine {
  return {
    lineId: createLineId(),
    productId,
    addedAt: new Date().toISOString(),
  };
}

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "hydrate":
      return {
        ...state,
        hasHydrated: true,
        lines: action.lines,
      };
    case "open":
      return {
        ...state,
        isOpen: true,
      };
    case "close":
      return {
        ...state,
        isOpen: false,
      };
    case "add":
      return {
        ...state,
        isOpen: true,
        lines: [...state.lines, action.line],
      };
    case "remove":
      return {
        ...state,
        lines: state.lines.filter((line) => line.lineId !== action.lineId),
      };
    case "clear":
      return {
        ...state,
        isOpen: false,
        lines: [],
      };
    default:
      return state;
  }
}

export function resolveCartLines(lines: CartLine[]): CartLineWithProduct[] {
  return lines.flatMap((line) => {
    const product = products.find((candidate) => candidate.id === line.productId);

    if (!product) {
      return [];
    }

    return [{ ...line, product }];
  });
}

export function calculateSubtotalCents(lines: CartLine[]): number {
  return resolveCartLines(lines).reduce(
    (subtotal, line) => subtotal + line.product.priceCents,
    0,
  );
}

export function loadCartLines(): CartLine[] {
  if (typeof window === "undefined") {
    return [];
  }

  const rawValue = window.localStorage.getItem(CART_STORAGE_KEY);

  if (!rawValue) {
    return [];
  }

  try {
    const parsed = JSON.parse(rawValue) as CartLine[];

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(
      (line) =>
        typeof line.lineId === "string" &&
        typeof line.productId === "string" &&
        typeof line.addedAt === "string",
    );
  } catch {
    return [];
  }
}

export function saveCartLines(lines: CartLine[]): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
}

export function loadOrderSnapshot(): OrderSnapshot | null {
  if (typeof window === "undefined") {
    return null;
  }

  const rawValue = window.sessionStorage.getItem(LAST_ORDER_STORAGE_KEY);

  if (rawValue === cachedOrderRawValue) {
    return cachedOrderSnapshot;
  }

  cachedOrderRawValue = rawValue;

  if (!rawValue) {
    cachedOrderSnapshot = null;
    return null;
  }

  try {
    const parsedValue = JSON.parse(rawValue) as unknown;

    cachedOrderSnapshot = isOrderSnapshot(parsedValue) ? parsedValue : null;
    return cachedOrderSnapshot;
  } catch {
    cachedOrderSnapshot = null;
    return null;
  }
}

export function subscribeToOrderSnapshot(listener: () => void): () => void {
  orderSnapshotListeners.add(listener);

  const handleStorage = (event: StorageEvent) => {
    if (
      event.storageArea === window.sessionStorage &&
      event.key === LAST_ORDER_STORAGE_KEY
    ) {
      listener();
    }
  };

  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }

  return () => {
    orderSnapshotListeners.delete(listener);

    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

export function saveOrderSnapshot(order: OrderSnapshot): void {
  if (typeof window === "undefined") {
    return;
  }

  const serializedOrder = JSON.stringify(order);

  cachedOrderRawValue = serializedOrder;
  cachedOrderSnapshot = order;
  window.sessionStorage.setItem(LAST_ORDER_STORAGE_KEY, serializedOrder);
  orderSnapshotListeners.forEach((listener) => listener());
}

export function buildOrderSnapshot(
  lines: CartLine[],
  shipping: CheckoutForm,
): OrderSnapshot {
  const items: OrderItem[] = resolveCartLines(lines).map((line) => ({
    lineId: line.lineId,
    productId: line.product.id,
    name: line.product.name,
    collectionLabel: line.product.collectionLabel,
    priceCents: line.product.priceCents,
    imageSrc: line.product.imageSrc,
  }));

  const subtotalCents = items.reduce(
    (subtotal, item) => subtotal + item.priceCents,
    0,
  );

  return {
    orderId: createOrderId(),
    items,
    shipping,
    subtotalCents,
    createdAt: new Date().toISOString(),
  };
}
