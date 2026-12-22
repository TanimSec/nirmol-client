"use client";

import Link from "next/link";
import { EmptyState } from "@/components/dashboard/empty-state";
import { PageHeader } from "@/components/dashboard/page-header";
import { RequestList, sortFilter, statusFilter } from "@/components/requests/request-list";
import { Button } from "@/components/ui/button";

export function CustomerRequests() {
  const newRequest = (
    <Button asChild>
      <Link href="/dashboard/request-pickup">Request a pickup</Link>
    </Button>
  );
  return (
    <>
      <PageHeader title="My requests">{newRequest}</PageHeader>
      <RequestList
        role="CUSTOMER"
        path="/customer/requests"
        search="Search by request number"
        filters={[statusFilter, sortFilter]}
        empty={
          <EmptyState title="No pickups yet" text="Your requests and their progress will be listed here.">
            {newRequest}
          </EmptyState>
        }
      />
    </>
  );
}
