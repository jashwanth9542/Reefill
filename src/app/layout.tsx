import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { CartProvider } from "@/components/explore/CartProvider";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SITE_CONFIG } from "@/lib/seo";
import "./globals.css";

const playfairDisplay = localFont({
  src: [
    {
      path: "./fonts/playfair-display-latin-normal.woff2",
      weight: "400 700",
      style: "normal",
    },
  ],
  variable: "--font-playfair",
  display: "swap",
});

const playfairDisplayItalic = localFont({
  src: [
    {
      path: "./fonts/playfair-display-latin-italic.woff2",
      weight: "400 700",
      style: "italic",
    },
  ],
  variable: "--font-playfair-italic",
  preload: false,
  display: "swap",
});

const plusJakartaSans = localFont({
  src: [
    {
      path: "./fonts/plus-jakarta-sans-latin-normal.woff2",
      weight: "400 700",
      style: "normal",
    },
  ],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE_CONFIG.defaultTitle,
  description: SITE_CONFIG.defaultDescription,
  robots: SITE_CONFIG.allowSearchIndexing
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${playfairDisplayItalic.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream text-deep-brown">
        <CartProvider>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
