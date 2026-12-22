import { Skeleton } from "@/components/ui/skeleton";

/** Shown while the session is checked. Matches the shell, so nothing jumps when it arrives. */
export function DashboardLoading() {
  return (
    <div className="min-h-svh lg:grid lg:grid-cols-[16rem_1fr]" role="status">
      <span className="sr-only">Loading your dashboard</span>
      <div className="hidden border-r bg-card lg:block" />
      <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-10 lg:py-9">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-72 w-full" />
      </div>
    </div>
  );
}
