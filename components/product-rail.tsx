"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatCurrency } from "@/lib/format";
import type { Product } from "@/lib/types";
import { useCart } from "@/providers/cart-provider";

const categoryShapes: Record<Product["category"], string> = {
  "t-shirt": "M24 118C40 76 72 44 134 36C189 28 244 50 272 93C296 130 296 180 272 216C243 260 188 280 132 272C78 264 39 234 24 196C15 172 15 144 24 118Z",
  pants:
    "M102 22H195L212 102L194 282H154L146 168H152L144 282H104L86 102L102 22Z",
  sweatshirt:
    "M48 98L88 64L126 84H170L208 64L248 98L228 146L232 236H64L68 146L48 98Z",
};

const categoryBackgrounds: Record<Product["category"], string> = {
  "t-shirt": "#eceff6",
  pants: "#eee7dd",
  sweatshirt: "#e7ece8",
};

function resolveCategory(product: Product): Product["category"] {
  if (
    product.category === "t-shirt" ||
    product.category === "pants" ||
    product.category === "sweatshirt"
  ) {
    return product.category;
  }

  return "t-shirt";
}

function resolveProductName(product: Product): string {
  const safeName = typeof product.name === "string" ? product.name.trim() : "";
  return safeName || "Untitled product";
}

function resolveCollectionLabel(product: Product): string {
  const safeLabel =
    typeof product.collectionLabel === "string"
      ? product.collectionLabel.trim()
      : "";
  return safeLabel || "Catalog item";
}

function resolveImageSource(product: Product): string {
  return typeof product.imageSrc === "string" ? product.imageSrc.trim() : "";
}

function resolveAltText(product: Product, productName: string): string {
  const safeAlt = typeof product.alt === "string" ? product.alt.trim() : "";
  return safeAlt || `${productName} product image`;
}

function resolvePriceLabel(product: Product): string {
  const safePrice =
    typeof product.priceCents === "number" &&
    Number.isFinite(product.priceCents) &&
    product.priceCents >= 0
      ? product.priceCents
      : null;

  return safePrice === null ? "Price unavailable" : formatCurrency(safePrice);
}

function resolveSwatches(product: Product): string[] {
  if (!Array.isArray(product.swatches)) {
    return [];
  }

  return product.swatches.filter(
    (swatch): swatch is string =>
      typeof swatch === "string" && swatch.trim().length > 0,
  );
}

function dedupeProductsById(products: Product[]): Product[] {
  const seenIds = new Set<string>();

  return products.filter((product) => {
    const normalizedId =
      typeof product.id === "string" ? product.id.trim() : "";

    if (!normalizedId) {
      return true;
    }

    if (seenIds.has(normalizedId)) {
      return false;
    }

    seenIds.add(normalizedId);
    return true;
  });
}

function ProductPlaceholder({ product }: { product: Product }) {
  const category = resolveCategory(product);
  const productName = resolveProductName(product);
  const productSwatches = resolveSwatches(product);
  const gradientId = `placeholder-${
    typeof product.id === "string" && product.id.trim().length > 0
      ? product.id.trim()
      : "missing-id"
  }`;
  const accent = productSwatches[0] ?? categoryBackgrounds[category];
  const deepAccent = productSwatches[1] ?? "#1f1f1f";

  return (
    <svg
      aria-label={`${productName} placeholder artwork`}
      className="aspect-[4/3] h-auto w-full"
      role="img"
      viewBox="0 0 320 240"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.4" />
          <stop offset="100%" stopColor={deepAccent} stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <rect fill={`url(#${gradientId})`} height="240" rx="22" width="320" />
      <path d={categoryShapes[category]} fill={deepAccent} fillOpacity="0.18" />
      <circle cx="246" cy="56" fill="#ffffff" fillOpacity="0.52" r="28" />
      <path
        d="M30 187C58 176 97 172 136 176C165 179 195 186 232 190C262 194 289 192 305 187"
        stroke="#ffffff"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function ProductMedia({ product }: { product: Product }) {
  const [showFallback, setShowFallback] = useState(false);
  const productName = resolveProductName(product);
  const imageSource = resolveImageSource(product);
  const altText = resolveAltText(product, productName);

  if (showFallback || !imageSource) {
    return <ProductPlaceholder product={product} />;
  }

  return (
    <Image
      alt={altText}
      className="aspect-[4/3] h-auto w-full rounded-[1rem] object-cover"
      height={720}
      onError={() => setShowFallback(true)}
      src={imageSource}
      width={960}
    />
  );
}

function Swatch({ color, productName }: { color: string; productName: string }) {
  return (
    <span
      aria-label={`${productName} color ${color}`}
      className="inline-block h-4 w-4 rounded-full border border-black/10"
      role="img"
      style={{ backgroundColor: color }}
    />
  );
}

export function ProductRail({
  id,
  title,
  description,
  products,
}: {
  id: string;
  title: string;
  description: string;
  products: Product[];
}) {
  const { addProduct } = useCart();
  const dedupedProducts = dedupeProductsById(products);

  return (
    <section aria-labelledby={`${id}-title`} id={id}>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="meta-kicker">Curated Picks</p>
          <h2
            className="mt-2 text-[1.5rem] leading-[1.05] tracking-[-0.03em] md:text-[1.85rem]"
            id={`${id}-title`}
          >
            {title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-[var(--ink)]/70">{description}</p>
        </div>
      </div>

      {dedupedProducts.length === 0 ? (
        <div className="surface-panel p-7 text-sm text-[var(--ink)]/70">
          No products match this selection yet.
        </div>
      ) : (
        <div
          aria-label={`${title} products`}
          className="flex flex-col gap-4 md:flex-row md:gap-5 md:overflow-x-auto md:pb-2 md:[scrollbar-width:thin]"
          role="list"
        >
          {dedupedProducts.map((product, index) => {
            const productName = resolveProductName(product);
            const collectionLabel = resolveCollectionLabel(product);
            const productPrice = resolvePriceLabel(product);
            const productSwatches = resolveSwatches(product);
            const productId =
              typeof product.id === "string" ? product.id.trim() : "";
            const detailSlug =
              typeof product.slug === "string" ? product.slug.trim() : "";
            const isOutOfStock = product.inStock === false;
            const canQuickAdd = !isOutOfStock && productId.length > 0;
            const productKey = productId || `${id}-product-${index}`;
            const detailHref = detailSlug ? `/products/${detailSlug}` : "#";

            return (
              <article
                className="surface-panel p-4 md:min-w-[300px] md:max-w-[300px] md:snap-start"
                key={productKey}
                role="listitem"
              >
                <div className="rounded-[1.2rem] bg-white p-3.5">
                  <ProductMedia product={product} />
                </div>

                <div className="mt-4">
                  <p className="meta-kicker product-feed-kicker">{collectionLabel}</p>
                  <div className="mt-2 flex items-start justify-between gap-3">
                    <h3 className="product-card-title tracking-[-0.03em]">
                      {productName}
                    </h3>
                    <p className="product-card-price">{productPrice}</p>
                  </div>

                  <div className="mt-3 flex items-center gap-1.5">
                    {productSwatches.length ? (
                      productSwatches.slice(0, 4).map((swatch) => (
                        <Swatch
                          color={swatch}
                          key={swatch}
                          productName={productName}
                        />
                      ))
                    ) : (
                      <span className="text-xs text-[var(--ink)]/65">Core palette</span>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <button
                      aria-label={`${isOutOfStock ? "Out of stock" : "Quick add"} ${productName}${isOutOfStock ? "" : " to cart"}`}
                      className="pill-control primary-pill px-4 py-2.5 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)] disabled:cursor-not-allowed disabled:opacity-70"
                      disabled={!canQuickAdd}
                      onClick={() => {
                        if (canQuickAdd) {
                          addProduct(productId);
                        }
                      }}
                      type="button"
                    >
                      {isOutOfStock ? "Out of stock" : "Quick add"}
                    </button>
                    <Link
                      aria-disabled={!detailSlug}
                      className="pill-control px-4 py-2.5 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
                      href={detailHref}
                      onClick={(event) => {
                        if (!detailSlug) {
                          event.preventDefault();
                        }
                      }}
                      tabIndex={detailSlug ? undefined : -1}
                    >
                      View details
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
