import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { homeFor, type CurrentUser, type Role } from "@/types/user";
import { auth, connectAuthDb } from "./auth";

/** Reads the request, so every caller must sit behind Suspense. */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const requestHeaders = await headers();
  await connectAuthDb();
  const session = await auth.api.getSession({ headers: requestHeaders });
  if (!session || session.user.status !== "ACTIVE") return null;
  const { id, name, email, image, phone, role, mustChangePassword } = session.user;
  return {
    id,
    name,
    email,
    image: image ?? null,
    phone: phone ?? null,
    role: role as Role,
    mustChangePassword: Boolean(mustChangePassword),
  };
});

/** Page protection. Express repeats the check for every piece of data. */
export async function requireRole(role: Role) {
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${homeFor[role]}`);
  if (user.role !== role) redirect("/access-denied");
  if (user.mustChangePassword) redirect("/change-password");
  return user;
}
