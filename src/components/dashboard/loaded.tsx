import type { UseQueryResult } from "@tanstack/react-query";
import { CircleAlertIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { messageOf } from "@/lib/use-api";

/** Loading, failed or ready. A failed refresh keeps showing the data that is already here. */
export function Loaded<T>({
  query,
  skeleton,
  children,
}: {
  query: Pick<UseQueryResult<T>, "data" | "error" | "refetch" | "isFetching">;
  skeleton: React.ReactNode;
  children: (data: T) => React.ReactNode;
}) {
  if (query.data !== undefined) return children(query.data);
  if (query.error) {
    return (
      <div role="alert" className="flex flex-col items-start gap-3 p-5">
        <p className="flex gap-2.5">
          <CircleAlertIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-bad" />
          {messageOf(query.error)}
        </p>
        <Button variant="outline" disabled={query.isFetching} onClick={() => void query.refetch()}>
          Try again
        </Button>
      </div>
    );
  }
  return (
    <div role="status">
      <span className="sr-only">Loading</span>
      {skeleton}
    </div>
  );
}
