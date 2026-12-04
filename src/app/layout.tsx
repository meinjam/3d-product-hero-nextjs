import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const foundersGroteskCondensed = localFont({
  src: [
    {
      path: "./fonts/founders-grotesk-condensed-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/founders-grotesk-condensed-medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/founders-grotesk-condensed-semibold.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-condensed",
  display: "swap",
});

export const metadata: Metadata = {
  title: "More Nutrition — Matcha meets Protein",
  description:
    "Our More Protein Iced Matcha Latte blends matcha with protein and glucomannan, a natural fiber that supports weight loss.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${foundersGroteskCondensed.variable} h-full antialiased`}
    >
      <body className="min-h-full overflow-x-clip bg-[var(--color-blush)] font-sans text-[var(--color-crimson)]">
        {children}
      </body>
    </html>
  );
}
