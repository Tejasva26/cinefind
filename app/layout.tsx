import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CineFind – Discover Movies Your Way",
  description:
    "Search movies and series, save your favourites, and build your personal watchlist with CineFind.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
