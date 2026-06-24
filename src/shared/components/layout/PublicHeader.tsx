import Link from "next/link";
import { AUTH_ROUTES, PUBLIC_ROUTES } from "@/shared/lib/routes";

export function PublicHeader() {
  return (
    <header className="border-b">
      <nav className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-6">
        <Link className="mr-auto font-semibold" href={PUBLIC_ROUTES[0]}>
          EXE101
        </Link>
        <Link href={PUBLIC_ROUTES[1]}>About</Link>
        <Link href={AUTH_ROUTES[0]}>Login</Link>
      </nav>
    </header>
  );
}
