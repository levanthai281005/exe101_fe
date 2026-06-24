import type { ReactNode } from "react";
import { DashboardSidebar } from "@/shared/components/layout/DashboardSidebar";

export function DashboardShell({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div className="flex min-h-screen">
      <DashboardSidebar />
      <main className="min-w-0 flex-1 bg-neutral-50 p-8">{children}</main>
    </div>
  );
}
