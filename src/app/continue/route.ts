import { NextResponse, type NextRequest } from "next/server";
import { nextPathFor } from "@/lib/next-path";
import { getCurrentUser } from "@/lib/session";

/** Every login ends here, by email or Google, and goes on to the page for the user's role. */
export async function GET(request: NextRequest) {
  const user = await getCurrentUser();
  const next = request.nextUrl.searchParams.get("next");
  const path = !user
    ? "/login"
    : user.mustChangePassword
      ? "/change-password"
      : nextPathFor(user.role, next);
  return NextResponse.redirect(new URL(path, request.url));
}
