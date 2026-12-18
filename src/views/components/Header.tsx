
"use client";

import {
  CircleUser,
  Film,
  Heart,
  House,
  LogIn,
  Activity,
} from "lucide-react";

import type { User } from "firebase/auth";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "../../viewmodels/useAuth";

const links = [
  { label: "Home", href: "/", icon: House },
  { label: "Favorites", href: "/favorites", icon: Heart },
  { label: "System Status", href: "/health", icon: Activity },
  { label: "Login / Signup", href: "/auth", icon: LogIn },
];

export default function Header({
  user,
}: {
  user: User | null | undefined;
}) {
  const pathname = usePathname();

  return (
<header className="sticky top-0 z-20 border-b border-white/10 bg-zinc-950/20 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-amber-400"
        >
          <span className="grid size-9 place-items-center rounded-lg bg-amber-400 text-zinc-950">
            <Film className="size-5" aria-hidden />
          </span>

          <span className="font-serif text-xl font-semibold tracking-tight text-stone-50">
            CineFind
          </span>
        </Link>

        <nav aria-label="Main" className="flex items-center gap-1">
          {links
            .filter((l) => l.href !== "/auth" || user === null)
            .map(({ label, href, icon: Icon }) => {
              const current = pathname === href;

              return (
                <Link
                  key={label}
                  href={href}
                  aria-current={current ? "page" : undefined}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-amber-400 ${
                    current
                      ? "bg-white/10 text-amber-300"
                      : "text-stone-300 hover:bg-white/5 hover:text-stone-50"
                  }`}
                >
                  <Icon className="size-4" aria-hidden />
                  <span className="hidden sm:inline">{label}</span>
                  <span className="sr-only sm:hidden">{label}</span>
                </Link>
              );
            })}

          {user && (
            <details key={pathname} className="relative">
              <summary
                aria-label="Account menu"
                className="flex cursor-pointer list-none items-center rounded-lg px-3 py-2 text-amber-300 hover:bg-white/5"
              >
                <CircleUser className="size-5" aria-hidden />
              </summary>

              <div className="absolute right-0 mt-2 w-56 rounded-xl border border-white/10 bg-zinc-900 p-3 text-sm">
                <p className="truncate text-stone-400">{user.email}</p>

                <button
                  type="button"
                  onClick={() => void logout()}
                  className="mt-2 w-full rounded-lg py-2 text-left font-medium hover:text-amber-300"
                >
                  Log out
                </button>
              </div>
            </details>
          )}
        </nav>
      </div>
    </header>
  );
}
