import { toast } from "sonner";
import { clearToken } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

/** A full page load, so nothing of the signed-in page stays behind. */
export async function logOut() {
  const { error } = await authClient.signOut().catch(() => ({ error: true }));
  if (error) {
    toast.error("You are still logged in. Check your connection and try again.");
    return;
  }
  clearToken();
  window.location.assign("/");
}
