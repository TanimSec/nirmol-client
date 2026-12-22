import type { Metadata } from "next";
import Link from "next/link";
import { StatusPage } from "@/components/status-page";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <StatusPage
      code="404"
      title="This page does not exist"
      text="The address may be mistyped, or the page was moved."
    >
      <Button asChild size="lg">
        <Link href="/">Go to the homepage</Link>
      </Button>
      <Button asChild size="lg" variant="outline">
        <Link href="/waste-categories">See waste categories</Link>
      </Button>
    </StatusPage>
  );
}
