import type { Metadata } from "next";
import Link from "next/link";
import { StatusPage } from "@/components/status-page";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Login needed" };

export default function UnauthorizedPage() {
  return (
    <StatusPage
      code="401"
      title="Log in to see this page"
      text="You are not logged in, or your session has ended."
    >
      <Button asChild size="lg">
        <Link href="/login">Log in</Link>
      </Button>
      <Button asChild size="lg" variant="outline">
        <Link href="/register">Create an account</Link>
      </Button>
    </StatusPage>
  );
}
