"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFavorites } from "@/hooks/useFavorites";

const links = [
  { href: "/experiences", label: "Explore" },
  { href: "/favorites", label: "Favorites" },
  { href: "/profile", label: "Profile" },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600";

const isActive = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

const Navbar = () => {
  const pathname = usePathname();
  const { favoriteIds } = useFavorites();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3 md:px-6">
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className={`rounded text-lg font-bold tracking-tight text-indigo-700 ${focusRing}`}
        >
          Wanderlust
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 md:gap-2">
          {links.map(({ href, label }) => {
            const active = isActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-8 items-center gap-1 rounded-full px-2.5 py-1 text-sm font-medium transition-colors md:px-3 ${focusRing} ${
                  active
                    ? "bg-indigo-100 text-indigo-800"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {label}
                {href === "/favorites" && (
                  <>
                    <span
                      aria-hidden="true"
                      className="rounded-full bg-indigo-600 px-1.5 text-xs font-semibold text-white"
                    >
                      {favoriteIds.length}
                    </span>
                    <span className="sr-only">{favoriteIds.length} saved</span>
                  </>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
