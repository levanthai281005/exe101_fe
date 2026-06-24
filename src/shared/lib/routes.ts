import type { UserRole } from "@/shared/types/auth.type";

export const PUBLIC_ROUTES = ["/", "/about"] as const;
export const AUTH_ROUTES = ["/login", "/register"] as const;
export const DASHBOARD_ROUTES = [
  "/dashboard",
  "/profile",
  "/settings",
] as const;
export const ADMIN_ROUTES = ["/admin"] as const;

export const ROLE_DEFAULT_ROUTES: Record<UserRole, string> = {
  guest: "/login",
  seller: "/dashboard",
  renter: "/dashboard",
  admin: "/admin",
  moderator: "/moderator",
};

const matchesRoute = (pathname: string, route: string) =>
  pathname === route || (route !== "/" && pathname.startsWith(`${route}/`));

export function isPublicRoute(pathname: string) {
  return PUBLIC_ROUTES.some((route) => matchesRoute(pathname, route));
}

export function isAuthRoute(pathname: string) {
  return AUTH_ROUTES.some((route) => matchesRoute(pathname, route));
}

export function getDefaultRouteByRole(role: UserRole) {
  return ROLE_DEFAULT_ROUTES[role];
}

export function canAccessRoute(role: UserRole, pathname: string) {
  if (isPublicRoute(pathname) || (role === "guest" && isAuthRoute(pathname)))
    return true;
  if (role === "guest") return false;
  if (ADMIN_ROUTES.some((route) => matchesRoute(pathname, route)))
    return role === "admin";
  return DASHBOARD_ROUTES.some((route) => matchesRoute(pathname, route));
}
