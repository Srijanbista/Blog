"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/Button";

const navItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "New Post", href: "/posts/new" },
];

export const AppShell = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-blue-100 text-slate-900 transition-colors dark:from-slate-950 dark:via-blue-950 dark:to-slate-900 dark:text-white">
      <header className="border-b border-black/5 bg-white/70 text-slate-900 shadow-sm backdrop-blur dark:border-white/10 dark:bg-black/30 dark:text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <Link href="/dashboard" className="text-lg font-semibold tracking-tight">
            StoryForge
          </Link>
          <nav className="flex items-center gap-2 text-sm">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3 py-1 transition ${
                  pathname === item.href
                    ? "bg-white/10 text-black "
                    : "hover:bg-slate-200 hover:text-slate-900 dark:hover:bg-white/10 dark:hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3 text-sm">
            <ThemeToggle />
            {user && (
              <div className="hidden text-right md:block">
                <p className="text-xs text-slate-500 dark:text-white/60">Logged in as</p>
                <p className="font-medium">{user.name}</p>
              </div>
            )}
            <Button variant="ghost" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
    </div>
  );
};

