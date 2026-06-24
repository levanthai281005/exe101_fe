"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/features/auth/stores/auth.store";
import { cn } from "@/shared/lib/utils";
import type { UserRole } from "@/shared/types/auth.type";

const navigationByRole: Record<UserRole, { href: string; label: string }[]> = {
  guest: [],
  student: [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/profile", label: "Profile" },
    { href: "/settings", label: "Settings" },
  ],
  teacher: [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/profile", label: "Profile" },
    { href: "/settings", label: "Settings" },
  ],
  admin: [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/admin", label: "Administration" },
    { href: "/profile", label: "Profile" },
    { href: "/settings", label: "Settings" },
  ],
};

export function DashboardSidebar() {
  const pathname = usePathname();
  const role = useAuthStore((state) => state.user?.role ?? "guest");
  return (
    <aside className="w-64 border-r bg-neutral-950 p-5 text-white">
      <Link className="mb-8 block text-lg font-semibold" href="/dashboard">
        EXE101
      </Link>
      <nav className="space-y-1">
        {navigationByRole[role].map((item) => (
          <Link
            className={cn(
              "block rounded-md px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800",
              pathname === item.href && "bg-neutral-800 text-white",
            )}
            href={item.href}
            key={item.href}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
