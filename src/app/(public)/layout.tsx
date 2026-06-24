import type { ReactNode } from "react";
import { PublicHeader } from "@/shared/components/layout/PublicHeader";

export default function PublicLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div className="min-h-screen">
      <PublicHeader />
      <main className="mx-auto max-w-6xl px-6 py-12">{children}</main>
    </div>
  );
}
