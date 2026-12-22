import { CheckIcon, XIcon } from "lucide-react";
import { formatDateTime } from "@/lib/format";
import type { CollectionRequest, RequestStatus } from "@/types/request";

const steps: { status: RequestStatus; title: string; next: string }[] = [
  { status: "REQUESTED", title: "Request sent", next: "" },
  { status: "APPROVED", title: "Approved, operator assigned", next: "Our office checks the request" },
  { status: "SCHEDULED", title: "Pickup scheduled", next: "The operator confirms a day and time" },
  { status: "COLLECTED", title: "Collected and weighed", next: "The operator weighs each category" },
  { status: "AWAITING_PAYMENT", title: "Final fee ready", next: "The operator confirms the fee" },
  { status: "PAID", title: "Payment received", next: "The customer pays online" },
  { status: "COMPLETED", title: "Sorted and recycled", next: "We record what was recycled" },
];

/** The path of a request, with the time of each step that happened. */
export function RequestTimeline({ request }: { request: CollectionRequest }) {
  const { status, statusHistory } = request;
  const stopped = status === "REJECTED" || status === "CANCELLED";
  // The last entry for a status, because a pickup can be scheduled more than once.
  const entry = (wanted: RequestStatus) => statusHistory.findLast((item) => item.status === wanted);
  const current = steps.findIndex((step) => step.status === status);
  const shown = stopped ? steps.filter((step) => entry(step.status)) : steps;
  const end = stopped ? entry(status) : undefined;

  return (
    <ol>
      {shown.map((step, index) => {
        const done = stopped || index <= current;
        const isLast = index === shown.length - 1 && !stopped;
        const at = entry(step.status)?.at;
        return (
          <li key={step.status} aria-current={index === current ? "step" : undefined} className="relative flex gap-3.5 pb-5 last:pb-0">
            {!isLast && (
              <span
                aria-hidden="true"
                className={`absolute top-6 bottom-0 left-[0.6875rem] w-0.5 ${stopped || index < current ? "bg-forest" : "bg-line"}`}
              />
            )}
            <span
              aria-hidden="true"
              className={`relative mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ${done ? "bg-forest text-ground" : "border-2 bg-card"}`}
            >
              {done && <CheckIcon className="size-3.5" strokeWidth={3} />}
            </span>
            <div>
              <p className={done ? "font-medium" : "text-muted-foreground"}>
                {step.title}
                {!done && <span className="sr-only">, not yet</span>}
              </p>
              <p className="text-sm text-muted-foreground">
                {done && at ? formatDateTime(at) : index === current + 1 ? step.next : null}
              </p>
            </div>
          </li>
        );
      })}
      {end && (
        <li aria-current="step" className="flex gap-3.5">
          <span aria-hidden="true" className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-bad text-white">
            <XIcon className="size-3.5" strokeWidth={3} />
          </span>
          <div>
            <p className="font-medium">
              {status === "REJECTED" ? "Rejected by our team" : `Cancelled by ${end.byRole === "CUSTOMER" ? "the customer" : "our team"}`}
            </p>
            <p className="text-sm text-muted-foreground">{formatDateTime(end.at)}</p>
            {end.note && <p className="mt-1 text-sm break-words">Reason: {end.note}</p>}
          </div>
        </li>
      )}
    </ol>
  );
}
