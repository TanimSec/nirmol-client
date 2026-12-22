"use client";

import { useState } from "react";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { ProcessingBadge } from "@/components/dashboard/status-badge";
import { Button } from "@/components/ui/button";
import { formatKg } from "@/lib/format";
import { streamVar } from "@/lib/streams";
import { useSend } from "@/lib/use-api";
import type { CollectionRequest } from "@/types/request";
import { RecyclingForm } from "./recycling-form";

/** Records each category of a paid request, then closes the request. */
export function RecyclingWork({ request }: { request: CollectionRequest }) {
  const send = useSend();
  const [openItem, setOpenItem] = useState<string>();
  const [completing, setCompleting] = useState(false);
  const waiting = request.items.filter((item) => item.recycling.status === "PENDING").length;

  return (
    <div>
      <ul className="divide-y">
        {request.items.map((item) => {
          const { recycling } = item;
          const isDone = recycling.status === "PROCESSED";
          return (
            <li key={item.id} className="py-4 first:pt-0">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                <span aria-hidden="true" className="h-11 w-1.5 rounded-full" style={{ background: streamVar(item.streamColor) }} />
                <div className="min-w-40 flex-1">
                  <p className="flex flex-wrap items-center gap-2 font-medium">
                    {item.name} <ProcessingBadge status={recycling.status} />
                  </p>
                  <p className="tnum text-[0.9375rem] text-muted-foreground">
                    Collected {formatKg(item.actualKg ?? 0)}
                    {isDone &&
                      `: ${formatKg(recycling.recyclableKg ?? 0)} recyclable, ${formatKg(recycling.nonRecyclableKg ?? 0)} not recyclable`}
                    {recycling.center && `, ${recycling.center.name}`}
                  </p>
                  {recycling.notes && <p className="mt-1 break-words">{recycling.notes}</p>}
                </div>
                {openItem !== item.id && (
                  <Button variant={isDone ? "ghost" : "outline"} onClick={() => setOpenItem(item.id)}>
                    {isDone ? "Correct" : "Record result"}
                    <span className="sr-only"> for {item.name}</span>
                  </Button>
                )}
              </div>
              {openItem === item.id && (
                <div className="mt-5 max-w-2xl rounded-lg bg-ground p-4 sm:p-5">
                  <RecyclingForm requestId={request.id} item={item} onDone={() => setOpenItem(undefined)} />
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <p className="text-muted-foreground">
          {waiting > 0
            ? `${waiting} of ${request.items.length} ${request.items.length === 1 ? "category" : "categories"} still to record`
            : "Every category is processed."}
        </p>
        <Button disabled={waiting > 0} onClick={() => setCompleting(true)}>
          Mark as completed
        </Button>
      </div>
      <ConfirmDialog
        open={completing}
        onOpenChange={setCompleting}
        title={`Complete ${request.requestNumber}?`}
        text="The customer gets the recycling result. It cannot be changed after this."
        confirm="Mark as completed"
        busyLabel="Completing…"
        onConfirm={() => send("PATCH", `/operator/requests/${request.id}/complete`)}
      />
    </div>
  );
}
