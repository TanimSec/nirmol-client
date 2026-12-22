import type { Metadata } from "next";
import Link from "next/link";
import { RecentRequests } from "@/components/dashboard/recent-requests";
import { StatGrid } from "@/components/dashboard/stat-grid";
import { StatusOverview } from "@/components/dashboard/status-overview";
import { Button } from "@/components/ui/button";
import { formatKg, formatMoney } from "@/lib/format";
import { sampleRequests, sampleStats } from "@/sample/customer";

export const metadata: Metadata = { title: "Overview" };

export default function CustomerOverviewPage() {
  const unpaid = sampleRequests.find((request) => request.status === "AWAITING_PAYMENT");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[1.75rem]">Overview</h1>
        <Button asChild>
          <Link href="/dashboard/request-pickup">Request a pickup</Link>
        </Button>
      </div>

      {unpaid && (
        <section
          aria-label="Payment due"
          className="flex flex-col gap-4 rounded-lg bg-forest p-5 text-ground sm:flex-row sm:items-center sm:justify-between"
        >
          <p>
            <span className="tnum font-semibold">{unpaid.requestNumber}</span> has been weighed. The final
            fee is <strong className="tnum font-semibold">{formatMoney(unpaid.fee)}</strong>.
          </p>
          <Button asChild className="bg-ground text-ink hover:bg-white">
            <Link href={`/dashboard/requests/${unpaid.id}`}>Pay now</Link>
          </Button>
        </section>
      )}

      <StatGrid
        stats={[
          { label: "Total requests", value: String(sampleStats.totalRequests) },
          { label: "Pending requests", value: String(sampleStats.pendingRequests) },
          { label: "Scheduled pickups", value: String(sampleStats.scheduledPickups) },
          { label: "Completed collections", value: String(sampleStats.completedCollections) },
          { label: "Total waste collected", value: formatKg(sampleStats.totalCollectedKg) },
          { label: "Total amount paid", value: formatMoney(sampleStats.totalPaid) },
        ]}
      />

      <div className="grid items-start gap-6 xl:grid-cols-[1fr_22rem]">
        <section className="overflow-hidden rounded-lg border bg-card" aria-labelledby="recent-title">
          <div className="flex items-center justify-between border-b px-4 py-4 sm:px-5">
            <h2 id="recent-title" className="text-lg">
              Recent requests
            </h2>
            <Link
              href="/dashboard/requests"
              className="font-medium text-forest underline-offset-4 hover:underline"
            >
              View all
            </Link>
          </div>
          <RecentRequests requests={sampleRequests} />
        </section>
        <section className="rounded-lg border bg-card p-5" aria-labelledby="status-title">
          <h2 id="status-title" className="mb-5 text-lg">
            Requests by status
          </h2>
          <StatusOverview counts={sampleStats.byStatus} />
        </section>
      </div>
    </div>
  );
}
