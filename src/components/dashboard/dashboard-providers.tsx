"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createContext, use, useState } from "react";
import { ApiError } from "@/lib/api";
import type { CurrentUser } from "@/types/user";

const UserContext = createContext<CurrentUser | null>(null);

export function useUser() {
  const user = use(UserContext);
  if (!user) throw new Error("useUser needs DashboardProviders");
  return user;
}

const isRefusal = (error: unknown) => error instanceof ApiError && error.status >= 400 && error.status < 500;

export function DashboardProviders({ user, children }: { user: CurrentUser; children: React.ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: { staleTime: 15_000, retry: (count, error) => count < 1 && !isRefusal(error) },
        },
      }),
  );
  return (
    <UserContext value={user}>
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    </UserContext>
  );
}
