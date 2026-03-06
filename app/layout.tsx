import type { Metadata } from "next";
import { Suspense } from "react";
import { CartDrawer } from "@/components/cart-drawer";
import { SiteHeader } from "@/components/site-header";
import { CartProvider } from "@/providers/cart-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "RetailNext Shop",
  description: "A polished demo storefront for the RetailNext interview exercise.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <CartProvider>
          <div className="min-h-screen">
            <Suspense fallback={<div aria-hidden="true" className="h-[5.1rem]" />}>
              <SiteHeader />
            </Suspense>
            <main>{children}</main>
            <CartDrawer />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
