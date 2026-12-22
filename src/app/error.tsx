"use client";

import Link from "next/link";
import { useEffect } from "react";
import { StatusPage } from "@/components/status-page";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusPage
      code="500"
      title="Something went wrong on our side"
      text="Your data is safe. Try again, and if it keeps happening, come back in a few minutes."
    >
      <Button size="lg" onClick={() => retry()}>
        Try again
      </Button>
      <Button asChild size="lg" variant="outline">
        <Link href="/">Go to the homepage</Link>
      </Button>
    </StatusPage>
  );
}
