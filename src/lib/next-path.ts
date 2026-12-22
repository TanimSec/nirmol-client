import { homeFor, type Role } from "@/types/user";

const areaFor: Record<Role, string> = {
  CUSTOMER: "/dashboard",
  OPERATOR: "/operator",
  ADMIN: "/admin",
};

/**
 * Where to go after login. Only pages in the user's own area count, so a link
 * can neither send them to another website nor to a page they may not open.
 */
export function nextPathFor(role: Role, next?: string | null) {
  if (!next) return homeFor[role];
  const url = URL.parse(next, "http://nirmol.local");
  const isOwn = url?.pathname === areaFor[role] || url?.pathname.startsWith(`${areaFor[role]}/`);
  if (!url || url.host !== "nirmol.local" || !isOwn) return homeFor[role];
  return url.pathname + url.search;
}
