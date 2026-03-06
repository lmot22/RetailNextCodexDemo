import type { Category, Product } from "@/lib/types";

const DEFAULT_RAIL_LIMIT = 6;
const DAY_IN_MS = 1000 * 60 * 60 * 24;

interface ProductSelectionOptions {
  category?: Category;
  query?: string;
  limit?: number;
}

export const products: Product[] = [
  {
    id: "prod-essential-tee",
    slug: "essential-tee",
    name: "Essential Tee",
    category: "t-shirt",
    collectionLabel: "CORE UNIFORM",
    priceCents: 5800,
    shortDescription:
      "A clean everyday tee with a structured drape and a polished finish for the retail demo floor.",
    fit: "Straight relaxed fit",
    material: "Compact cotton jersey",
    imageSrc: "/products/essential-tee-v2.png",
    alt: "A soft white t-shirt against a light gray studio background.",
    createdAt: "2025-01-12T08:00:00.000Z",
    swatches: ["#F5F4EF", "#171717", "#9097A0"],
  },
  {
    id: "prod-archive-graphic-tee",
    slug: "archive-graphic-tee",
    name: "Archive Graphic Tee",
    category: "t-shirt",
    collectionLabel: "GRAPHIC RELEASE",
    priceCents: 6400,
    shortDescription:
      "A statement tee with crisp front artwork and a boxy silhouette designed to feel collectible.",
    fit: "Boxy cropped fit",
    material: "Midweight cotton jersey",
    imageSrc: "/products/archive-graphic-tee-v2.png",
    alt: "A washed charcoal graphic t-shirt on a neutral background.",
    createdAt: "2025-02-03T08:00:00.000Z",
    swatches: ["#252525", "#CBC2B8", "#5D6678"],
  },
  {
    id: "prod-weekend-box-tee",
    slug: "weekend-box-tee",
    name: "Weekend Box Tee",
    category: "t-shirt",
    collectionLabel: "WEEKEND LAYER",
    priceCents: 5200,
    shortDescription:
      "A softer oversized tee built for casual layering, with a wide rib collar and slightly dropped shoulder.",
    fit: "Oversized weekend fit",
    material: "Brushed cotton knit",
    imageSrc: "/products/weekend-box-tee-v2.png",
    alt: "A pale blue oversized t-shirt against a light gray studio background.",
    createdAt: "2025-03-12T08:00:00.000Z",
    swatches: ["#C6D4E7", "#EFE9DE", "#4A5260"],
  },
  {
    id: "prod-tailored-utility-pant",
    slug: "tailored-utility-pant",
    name: "Tailored Utility Pant",
    category: "pants",
    collectionLabel: "STUDIO TAILORED",
    priceCents: 11800,
    shortDescription:
      "A clean utility trouser with a tapered leg, designed to land between merchandising polish and daily wear.",
    fit: "Tailored straight leg",
    material: "Stretch cotton twill",
    imageSrc: "/products/tailored-utility-pant-v2.png",
    alt: "A pair of slate utility pants photographed in a clean studio setup.",
    createdAt: "2025-07-08T08:00:00.000Z",
    swatches: ["#49515F", "#CFC9BC", "#111111"],
  },
  {
    id: "prod-commuter-pleated-trouser",
    slug: "commuter-pleated-trouser",
    name: "Commuter Pleated Trouser",
    category: "pants",
    collectionLabel: "CITY TRANSIT",
    priceCents: 12400,
    shortDescription:
      "A refined trouser with soft front pleats and a flexible waistband, built for repeat store-to-office wear.",
    fit: "Relaxed taper",
    material: "Performance suiting blend",
    imageSrc: "/products/relaxed-travel-pant-v2.png",
    alt: "A pair of sand pleated trousers on a pale neutral background.",
    createdAt: "2025-08-17T08:00:00.000Z",
    swatches: ["#C7B6A0", "#32353C", "#EEE8DE"],
  },
  {
    id: "prod-coast-cargo-pant",
    slug: "coast-cargo-pant",
    name: "Coast Cargo Pant",
    category: "pants",
    collectionLabel: "FIELD ACTIVE",
    priceCents: 10800,
    shortDescription:
      "A lighter cargo silhouette with tonal pockets and a clean cuff, tuned for a sport-forward merchandising story.",
    fit: "Easy utility fit",
    material: "Lightweight ripstop",
    imageSrc: "/products/tech-cargo-pant-v2.png",
    alt: "A pair of blue cargo pants presented on a subtle studio background.",
    createdAt: "2025-09-03T08:00:00.000Z",
    swatches: ["#5D6C83", "#21262D", "#D8DCE3"],
  },
  {
    id: "prod-soft-fleece-crew",
    slug: "soft-fleece-crew",
    name: "Soft Fleece Crew",
    category: "sweatshirt",
    collectionLabel: "LOUNGE STAPLE",
    priceCents: 8800,
    shortDescription:
      "A plush crewneck with an easy shoulder and tonal seam detail for a calm, premium casual shelf set.",
    fit: "Relaxed crew fit",
    material: "Loopback fleece",
    imageSrc: "/products/studio-crewneck.png",
    alt: "A cream fleece crewneck sweatshirt on a soft gray background.",
    createdAt: "2025-10-11T08:00:00.000Z",
    swatches: ["#F2F0E9", "#A3A6AD", "#202022"],
  },
  {
    id: "prod-ridge-quarter-zip",
    slug: "ridge-quarter-zip",
    name: "Ridge Quarter Zip",
    category: "sweatshirt",
    collectionLabel: "LATE SEASON",
    priceCents: 9600,
    shortDescription:
      "A versatile midweight layer with a structured collar and neat contrast zipper, built for transitional weather.",
    fit: "Structured athletic fit",
    material: "Double-knit jersey",
    imageSrc: "/products/fleece-half-zip.png",
    alt: "A dark quarter-zip sweatshirt photographed as a product still life.",
    createdAt: "2025-11-05T08:00:00.000Z",
    swatches: ["#232730", "#8E919A", "#EEECE6"],
  },
  {
    id: "prod-loft-hoodie",
    slug: "loft-hoodie",
    name: "Loft Hoodie",
    category: "sweatshirt",
    collectionLabel: "SOFT VOLUME",
    priceCents: 10200,
    shortDescription:
      "A premium hoodie with a roomy body and dense rib trim, designed to anchor the softer side of the assortment.",
    fit: "Roomy volume fit",
    material: "Heavy brushed fleece",
    imageSrc: "/products/zip-hoodie-v2.png",
    alt: "A muted gray hoodie centered on a clean, bright backdrop.",
    createdAt: "2025-12-01T08:00:00.000Z",
    swatches: ["#B8B5B0", "#111111", "#D6D2CB"],
  },
];

const categoryWeight: Record<Exclude<Category, "all">, number> = {
  "t-shirt": 4,
  pants: 8,
  sweatshirt: 6,
};

const catalogIndexById = new Map(products.map((product, index) => [product.id, index]));

const createdAtById = new Map(
  products.map((product) => {
    const timestamp = Number.parseInt(String(Date.parse(product.createdAt)), 10);

    return [product.id, Number.isNaN(timestamp) ? 0 : timestamp];
  }),
);

const newestCatalogTimestamp = Math.max(
  ...Array.from(createdAtById.values()),
  0,
);

function normalizeQuery(query: string | undefined): string {
  return query?.trim().toLowerCase() ?? "";
}

function resolveLimit(limit: number | undefined): number {
  if (!limit || Number.isNaN(limit)) {
    return DEFAULT_RAIL_LIMIT;
  }

  return Math.max(1, Math.floor(limit));
}

function filterProductsByContext({
  category = "all",
  query = "",
}: Pick<ProductSelectionOptions, "category" | "query">): Product[] {
  const normalizedQuery = normalizeQuery(query);

  return products.filter((product) => {
    const categoryMatch = category === "all" || product.category === category;

    if (!categoryMatch) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableText = [
      product.name,
      product.collectionLabel,
      product.shortDescription,
      product.material,
      product.fit,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

function calculateTrendingScore(product: Product): number {
  const catalogIndex = catalogIndexById.get(product.id) ?? 0;
  const nameCodeTotal = Array.from(product.name).reduce(
    (total, character) => total + character.charCodeAt(0),
    0,
  );
  const createdAtTimestamp = createdAtById.get(product.id) ?? 0;
  const ageInWeeks = Math.floor(
    (newestCatalogTimestamp - createdAtTimestamp) / (DAY_IN_MS * 7),
  );
  const freshnessScore = Math.max(0, 26 - ageInWeeks);
  const priceScore = Math.round(product.priceCents / 150);

  return (
    (nameCodeTotal % 83) +
    categoryWeight[product.category] * 20 +
    freshnessScore * 3 +
    priceScore +
    (products.length - catalogIndex)
  );
}

export const categoryLinks: Array<{ value: Category; label: string }> = [
  { value: "all", label: "All products" },
  { value: "t-shirt", label: "T-shirts" },
  { value: "pants", label: "Pants" },
  { value: "sweatshirt", label: "Sweatshirts" },
];

export function getProductsByCategory(category: Category): Product[] {
  return filterProductsByContext({ category });
}

export function getFilteredProducts({
  category = "all",
  query = "",
}: Pick<ProductSelectionOptions, "category" | "query"> = {}): Product[] {
  return filterProductsByContext({ category, query });
}

export function getNewArrivals(options: ProductSelectionOptions = {}): Product[] {
  const { category = "all", query = "", limit } = options;

  return filterProductsByContext({ category, query })
    .sort((productA, productB) => {
      const timestampDifference =
        (createdAtById.get(productB.id) ?? 0) - (createdAtById.get(productA.id) ?? 0);

      if (timestampDifference !== 0) {
        return timestampDifference;
      }

      return (
        (catalogIndexById.get(productB.id) ?? 0) -
        (catalogIndexById.get(productA.id) ?? 0)
      );
    })
    .slice(0, resolveLimit(limit));
}

export function getTrendingProducts(options: ProductSelectionOptions = {}): Product[] {
  const { category = "all", query = "", limit } = options;

  return filterProductsByContext({ category, query })
    .sort((productA, productB) => {
      const scoreDifference =
        calculateTrendingScore(productB) - calculateTrendingScore(productA);

      if (scoreDifference !== 0) {
        return scoreDifference;
      }

      return (
        (catalogIndexById.get(productB.id) ?? 0) -
        (catalogIndexById.get(productA.id) ?? 0)
      );
    })
    .slice(0, resolveLimit(limit));
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
