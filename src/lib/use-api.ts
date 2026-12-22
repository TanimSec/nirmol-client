import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { api, ApiError } from "./api";

/** Reads from Express. The address is the cache key. While a new page or filter loads, the old rows stay. */
export function useApi<T, M = undefined>(path: string, options: { refetchInterval?: number } = {}) {
  return useQuery({
    queryKey: [path],
    queryFn: ({ signal }) => api<T, M>(path, { signal }),
    // Another record must never show the previous one, so only lists keep their rows.
    placeholderData: (previous, query) =>
      query?.queryKey[0]?.toString().split("?")[0] === path.split("?")[0]
        ? keepPreviousData(previous)
        : undefined,
    ...options,
  });
}

/** Sends a change, then refreshes everything on screen, because one change can touch lists, totals and details. */
export function useSend() {
  const client = useQueryClient();
  return async function send<T = unknown>(method: "POST" | "PATCH" | "DELETE", path: string, body?: unknown) {
    try {
      const { data, message } = await api<T>(path, { method, body });
      if (message) toast.success(message);
      return data;
    } finally {
      // After a refusal too: someone else may have changed the record first.
      void client.invalidateQueries();
    }
  };
}

export const messageOf = (error: unknown) =>
  error instanceof ApiError ? error.message : "Something went wrong. Please try again.";
