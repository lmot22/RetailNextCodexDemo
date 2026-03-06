"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useCart } from "@/providers/cart-provider";

const shopCategories = [
  { value: "all", label: "All", href: "/" },
  { value: "t-shirt", label: "Tees", href: "/?category=t-shirt" },
  { value: "pants", label: "Pants", href: "/?category=pants" },
  { value: "sweatshirt", label: "Sweatshirts", href: "/?category=sweatshirt" },
] as const;

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="7" cy="7" r="4.2" stroke="currentColor" strokeWidth="1.2" />
      <path d="M10.1 10.1L13.2 13.2" stroke="currentColor" strokeLinecap="round" strokeWidth="1.2" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
    >
      {open ? (
        <path
          d="M4 4l8 8M12 4l-8 8"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.3"
        />
      ) : (
        <path
          d="M2.8 4.5h10.4M2.8 8h10.4M2.8 11.5h10.4"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.3"
        />
      )}
    </svg>
  );
}

function BagIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4.333 5.667V4.5a3.667 3.667 0 117.334 0v1.167M3.5 5.667h9l-.583 6.416a1.167 1.167 0 01-1.162 1.084H5.245a1.167 1.167 0 01-1.162-1.084L3.5 5.667z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function AccountIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="8" cy="5.2" r="2.3" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M3.5 13.2a4.5 4.5 0 019 0"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function SearchForm({
  currentCategory,
  defaultQuery,
  inputId,
}: {
  currentCategory: string;
  defaultQuery: string;
  inputId: string;
}) {
  return (
    <form
      action="/"
      className="relative"
      key={`${inputId}-${currentCategory}-${defaultQuery}`}
      role="search"
    >
      {currentCategory !== "all" ? (
        <input name="category" type="hidden" value={currentCategory} />
      ) : null}
      <label className="sr-only" htmlFor={inputId}>
        Search products
      </label>
      <input
        className="w-full rounded-full border border-[var(--border)] bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition-colors focus:border-[var(--ink)] md:w-[230px]"
        defaultValue={defaultQuery}
        id={inputId}
        name="q"
        placeholder="Search"
        type="search"
      />
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]">
        <SearchIcon />
      </span>
    </form>
  );
}

export function SiteHeader() {
  const { itemCount, openCart } = useCart();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const activeCategory = useMemo(() => {
    const rawCategory = searchParams.get("category");

    if (
      rawCategory === "t-shirt" ||
      rawCategory === "pants" ||
      rawCategory === "sweatshirt"
    ) {
      return rawCategory;
    }

    return "all";
  }, [searchParams]);

  const searchQuery = searchParams.get("q") ?? "";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b transition-all duration-200 ${
          isScrolled
            ? "border-[var(--border)] bg-white/95 shadow-[0_14px_38px_rgba(17,17,17,0.08)] backdrop-blur-[10px]"
            : "border-transparent bg-white/85 backdrop-blur-[8px]"
        }`}
      >
        <div className="mx-auto w-full max-w-[1600px] px-4 md:px-8 xl:px-16">
          <div className="hidden h-9 items-center justify-between border-b border-[var(--border)]/70 text-[0.7rem] tracking-[0.08em] text-[var(--muted)] md:flex">
            <p className="uppercase">Spring Drop 2026</p>
            <Link
              className="rounded px-1 py-0.5 text-[var(--ink)] transition-colors hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
              href="#spring-drop"
            >
              Explore Collection
            </Link>
          </div>

          <div className="flex h-[4.75rem] items-center justify-between gap-3">
            <Link
              className="inline-flex flex-col justify-center gap-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
              href="/"
            >
              <span className="meta-kicker leading-none">RetailNext</span>
              <span className="text-[1rem] leading-none tracking-[-0.04em]">Spring Drop</span>
            </Link>

            <nav aria-label="Shop categories" className="hidden items-center gap-5 md:flex">
              {shopCategories.map((category) => {
                const isHome = pathname === "/";
                const isActive = isHome && activeCategory === category.value;

                return (
                  <Link
                    aria-current={isActive ? "page" : undefined}
                    className={`rounded px-1 py-2 text-sm tracking-[0.02em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)] ${
                      isActive
                        ? "text-[var(--ink)]"
                        : "text-[var(--ink)]/72 hover:text-[var(--ink)]"
                    }`}
                    href={category.href}
                    key={category.value}
                  >
                    <span className="relative inline-block">
                      {category.label}
                      <span
                        aria-hidden="true"
                        className={`absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-[var(--accent)] transition-opacity ${
                          isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="hidden items-center gap-2.5 md:flex">
              <SearchForm
                currentCategory={activeCategory}
                defaultQuery={searchQuery}
                inputId="site-search-desktop"
              />
              <button
                aria-label="Account"
                className="pill-control px-3.5 py-2.5 text-sm"
                type="button"
              >
                <AccountIcon />
                <span>Account</span>
              </button>
              <button
                aria-label="Open cart"
                className="pill-control px-3.5 py-2.5"
                onClick={openCart}
                type="button"
              >
                <BagIcon />
                <span className="text-sm">Cart</span>
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--ink)] px-1 text-xs font-semibold text-white">
                  {itemCount}
                </span>
              </button>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <button
                aria-controls="mobile-shop-nav"
                aria-expanded={isMobileMenuOpen}
                aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                className="pill-control px-3 py-2"
                onClick={() => setIsMobileMenuOpen((open) => !open)}
                type="button"
              >
                <MenuIcon open={isMobileMenuOpen} />
                <span className="text-sm">Shop</span>
              </button>

              <button
                aria-label="Open cart"
                className="pill-control px-3 py-2"
                onClick={openCart}
                type="button"
              >
                <BagIcon />
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--ink)] px-1 text-xs font-semibold text-white">
                  {itemCount}
                </span>
              </button>
            </div>
          </div>

          <div
            className={`overflow-hidden transition-[max-height,opacity,padding] duration-200 md:hidden ${
              isMobileMenuOpen
                ? "max-h-[320px] border-t border-[var(--border)] pb-4 pt-3 opacity-100"
                : "max-h-0 py-0 opacity-0"
            }`}
            id="mobile-shop-nav"
          >
            <div className="space-y-3">
              <SearchForm
                currentCategory={activeCategory}
                defaultQuery={searchQuery}
                inputId="site-search-mobile"
              />
              <nav
                aria-label="Mobile shop categories"
                className="flex flex-wrap items-center gap-2"
              >
                {shopCategories.map((category) => {
                  const isHome = pathname === "/";
                  const isActive = isHome && activeCategory === category.value;

                  return (
                    <Link
                      aria-current={isActive ? "page" : undefined}
                      className={`rounded-full border px-3 py-2 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)] ${
                        isActive
                          ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                          : "border-[var(--border)] bg-white text-[var(--ink)]/85"
                      }`}
                      href={category.href}
                      key={category.value}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {category.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  aria-label="Account"
                  className="pill-control px-3 py-2 text-sm"
                  type="button"
                >
                  <AccountIcon />
                  <span>Account</span>
                </button>
                <Link
                  className="pill-control px-3 py-2 text-sm"
                  href="#spring-drop"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Spring Drop
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div aria-hidden="true" className="h-[4.75rem] md:h-[7rem]" />
    </>
  );
}
