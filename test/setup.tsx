import React from "react";
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

function createInMemoryStorage(): Storage {
  const entries = new Map<string, string>();

  return {
    get length() {
      return entries.size;
    },
    clear() {
      entries.clear();
    },
    getItem(key: string) {
      return entries.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(entries.keys())[index] ?? null;
    },
    removeItem(key: string) {
      entries.delete(key);
    },
    setItem(key: string, value: string) {
      entries.set(key, String(value));
    },
  };
}

function ensureStorage(storageType: "localStorage" | "sessionStorage"): void {
  const existingStorage = window[storageType] as Partial<Storage> | undefined;

  if (
    existingStorage &&
    typeof existingStorage.getItem === "function" &&
    typeof existingStorage.setItem === "function" &&
    typeof existingStorage.removeItem === "function" &&
    typeof existingStorage.clear === "function"
  ) {
    return;
  }

  Object.defineProperty(window, storageType, {
    configurable: true,
    value: createInMemoryStorage(),
  });
}

ensureStorage("localStorage");
ensureStorage("sessionStorage");

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  window.sessionStorage.clear();
});

vi.mock("next/image", () => ({
  default: (
    props: React.ImgHTMLAttributes<HTMLImageElement> & {
      fill?: boolean;
      priority?: boolean;
      src: string;
    },
  ) => {
    const imageProps = { ...props };

    delete imageProps.priority;
    delete imageProps.fill;

    return React.createElement("img", imageProps);
  },
}));

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) =>
    React.createElement("a", { href, ...props }, children),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
  }),
  notFound: vi.fn(),
}));
