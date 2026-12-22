"use client";

import { BellIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDateTime } from "@/lib/format";
import { messageOf, useApi, useSend } from "@/lib/use-api";
import type { PageMeta } from "@/types/list";
import type { Notification } from "@/types/notification";
import { useUser } from "./dashboard-providers";
import { requestsPathFor } from "./nav-items";
import { Loaded } from "./loaded";

export function NotificationBell({ className }: { className?: string }) {
  const { role } = useUser();
  const [open, setOpen] = useState(false);
  const send = useSend();
  const query = useApi<Notification[], PageMeta & { unread: number }>("/notifications?limit=30", {
    refetchInterval: 30_000,
  });
  const unread = query.data?.meta.unread ?? 0;

  const markRead = (path: string) =>
    send("PATCH", `/notifications/${path}`).catch((error) => toast.error(messageOf(error)));

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={`relative ${className ?? ""}`}
          aria-label={unread ? `Notifications, ${unread} unread` : "Notifications"}
        >
          <BellIcon className="size-5" />
          {unread > 0 && (
            <span
              aria-hidden="true"
              className="tnum absolute top-0.5 right-0 grid h-5 min-w-5 place-items-center rounded-full bg-bad px-1 text-xs leading-none text-white"
            >
              {unread > 99 ? "99+" : unread}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full gap-0 sm:max-w-md">
        <SheetHeader className="border-b pr-14">
          <SheetTitle className="text-xl">Notifications</SheetTitle>
          <SheetDescription>{unread ? `${unread} unread` : "You have read everything."}</SheetDescription>
          {unread > 0 && (
            <Button variant="outline" size="sm" className="mt-2 self-start" onClick={() => void markRead("read-all")}>
              Mark all as read
            </Button>
          )}
        </SheetHeader>
        <div className="flex-1 overflow-y-auto overscroll-contain">
          <Loaded query={query} skeleton={<Skeleton className="m-4 h-40" />}>
            {({ data }) =>
              data.length === 0 ? (
                <p className="p-5 text-muted-foreground">Updates about your requests will appear here.</p>
              ) : (
                <ul className="divide-y">
                  {data.map((item) => {
                    const content = (
                      <>
                        <span className="flex items-baseline justify-between gap-3">
                          <span className="font-medium">
                            {!item.readAt && (
                              <span className="mr-2 inline-block size-2 rounded-full bg-forest align-middle">
                                <span className="sr-only">Unread</span>
                              </span>
                            )}
                            {item.title}
                          </span>
                          <span className="shrink-0 text-sm text-muted-foreground">
                            {formatDateTime(item.createdAt)}
                          </span>
                        </span>
                        <span className="mt-1 block break-words text-muted-foreground">{item.message}</span>
                      </>
                    );
                    const style = `block w-full p-4 text-left hover:bg-wash ${item.readAt ? "" : "bg-forest-wash/60"}`;
                    const read = () => void (item.readAt || markRead(`${item.id}/read`));
                    return (
                      <li key={item.id}>
                        {item.requestId ? (
                          <Link
                            href={`${requestsPathFor[role]}/${item.requestId}`}
                            className={style}
                            onClick={() => {
                              read();
                              setOpen(false);
                            }}
                          >
                            {content}
                          </Link>
                        ) : (
                          <button type="button" className={style} onClick={read}>
                            {content}
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )
            }
          </Loaded>
        </div>
      </SheetContent>
    </Sheet>
  );
}
