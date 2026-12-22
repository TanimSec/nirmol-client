"use client";

import { useParams } from "next/navigation";
import { Loaded } from "@/components/dashboard/loaded";
import { Skeleton } from "@/components/ui/skeleton";
import { useApi } from "@/lib/use-api";
import type { CollectionRequest } from "@/types/request";

/** Loads the request named in the address. Express answers 404 for one that belongs to someone else. */
export function RequestPage({
  path,
  children,
}: {
  path: string;
  children: (request: CollectionRequest) => React.ReactNode;
}) {
  const { id } = useParams<{ id: string }>();
  const query = useApi<CollectionRequest>(`${path}/${encodeURIComponent(id)}`);
  return (
    <Loaded
      query={query}
      skeleton={
        <div className="space-y-6">
          <Skeleton className="h-16 w-72 max-w-full" />
          <div className="grid gap-6 xl:grid-cols-[1fr_22rem]">
            <Skeleton className="h-96" />
            <Skeleton className="h-96" />
          </div>
        </div>
      }
    >
      {({ data }) => children(data)}
    </Loaded>
  );
}
