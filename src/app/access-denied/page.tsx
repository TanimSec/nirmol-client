import type { Metadata } from "next";
import Link from "next/link";
import { StatusPage } from "@/components/status-page";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Access denied" };

export default function AccessDeniedPage() {
  return (
    <StatusPage
      code="403"
      title="Your account cannot open this page"
      text="It belongs to another type of account. Your own dashboard has everything you can use."
    >
      <Button asChild size="lg">
        {/* A route that redirects, so it must not be prefetched. */}
        <Link href="/continue" prefetch={false}>
          Go to my dashboard
        </Link>
      </Button>
      <Button asChild size="lg" variant="outline">
        <Link href="/">Go to the homepage</Link>
      </Button>
    </StatusPage>
  );
}
