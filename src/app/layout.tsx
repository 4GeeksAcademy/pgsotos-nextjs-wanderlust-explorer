import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist } from "next/font/google";
import FavoritesProvider from "@/components/FavoritesProvider";
import Navbar from "@/components/Navbar";
import NavbarFallback from "@/components/NavbarFallback";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wanderlust Explorer",
  description:
    "Discover and save unique experiences around the world, from food tours to sailing routes.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <FavoritesProvider>
          <Suspense fallback={<NavbarFallback />}>
            <Navbar />
          </Suspense>
          {children}
        </FavoritesProvider>
      </body>
    </html>
  );
}
