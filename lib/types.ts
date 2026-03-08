export type Category = "all" | "t-shirt" | "pants" | "sweatshirt";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Exclude<Category, "all">;
  collectionLabel: string;
  priceCents: number;
  shortDescription: string;
  fit: string;
  material: string;
  imageSrc: string;
  alt: string;
  createdAt: string;
  inStock?: boolean;
  swatches?: string[];
}

export type FeedSortDirection = "asc" | "desc";
export type NewArrivalsSortBy = "dateAdded" | "category";

export interface ProductInventorySnapshot {
  productId: Product["id"];
  dateAdded: string;
  availableUnits: number;
  intakeSource: "new-intake" | "carryover-stock";
}

export interface ProductVelocitySnapshot {
  productId: Product["id"];
  windowHours: number;
  viewEvents: number;
  addToCartEvents: number;
  sampledAt: string;
}

export interface NewArrivalsFeedItem {
  product: Product;
  inventory: ProductInventorySnapshot;
}

export interface TrendingNowFeedItem {
  product: Product;
  velocity: ProductVelocitySnapshot;
  rankingScore: number;
}

export interface NewArrivalsFeedOptions {
  category?: Category;
  sortBy?: NewArrivalsSortBy;
  sortDirection?: FeedSortDirection;
  limit?: number;
  now?: Date;
}

export interface TrendingNowFeedOptions {
  category?: Category;
  limit?: number;
  now?: Date;
  windowHours?: number;
}

export interface CartLine {
  lineId: string;
  productId: Product["id"];
  addedAt: string;
}

export interface CheckoutForm {
  fullName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface OrderItem {
  lineId: string;
  productId: Product["id"];
  name: string;
  collectionLabel: string;
  priceCents: number;
  imageSrc: string;
}

export interface OrderSnapshot {
  orderId: string;
  items: OrderItem[];
  shipping: CheckoutForm;
  subtotalCents: number;
  createdAt: string;
}
