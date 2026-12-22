import Image from "next/image";
import { Facts } from "@/components/dashboard/facts";
import { requestsPathFor } from "@/components/dashboard/nav-items";
import { PageHeader } from "@/components/dashboard/page-header";
import { Panel } from "@/components/dashboard/panel";
import { PaymentStatusBadge, RequestStatusBadge } from "@/components/dashboard/status-badge";
import { formatSlot } from "@/lib/dates";
import { formatDate } from "@/lib/format";
import type { CollectionRequest, Person } from "@/types/request";
import type { Role } from "@/types/user";
import { RecyclingSummary } from "./recycling-summary";
import { RequestItems } from "./request-items";
import { RequestTimeline } from "./request-timeline";

const link = "font-medium text-forest underline-offset-4 hover:underline";

const contact = ({ name, phone, email }: Person) => (
  <>
    {name}
    <a href={`tel:${phone}`} className={`tnum block ${link}`}>
      {phone}
    </a>
    <a href={`mailto:${email}`} className={`block break-all ${link}`}>
      {email}
    </a>
  </>
);

/** One request for any role. `actions` is what this person can do with it now. */
export function RequestDetails({
  request,
  role,
  buttons,
  actions,
  recycling,
  extra,
}: {
  request: CollectionRequest;
  role: Role;
  buttons?: React.ReactNode;
  actions?: React.ReactNode;
  /** Replaces the plain summary, for the operator who records it. */
  recycling?: React.ReactNode;
  extra?: React.ReactNode;
}) {
  const { pickup, schedule, collected, customer, operator, status } = request;
  const showRecycling = status === "PAID" || status === "COMPLETED";

  return (
    <>
      <PageHeader
        back={{ href: requestsPathFor[role], label: role === "OPERATOR" ? "Assigned requests" : "All requests" }}
        title={<span className="tnum">{request.requestNumber}</span>}
        text={
          <span className="flex flex-wrap items-center gap-2">
            <RequestStatusBadge status={status} />
            <PaymentStatusBadge status={request.paymentStatus} />
            <span>Sent {formatDate(request.createdAt)}</span>
          </span>
        }
      >
        {buttons}
      </PageHeader>

      <div className="grid items-start gap-6 xl:grid-cols-[1fr_22rem]">
        <div className="min-w-0 space-y-6">
          {actions}
          <Panel id="items" title="Waste and fee" flush>
            <RequestItems request={request} />
          </Panel>
          {showRecycling && (
            <Panel id="recycling" title="Recycling">
              {recycling ?? <RecyclingSummary items={request.items} />}
            </Panel>
          )}
          {extra}
        </div>

        <div className="grid min-w-0 gap-6 md:grid-cols-2 xl:grid-cols-1">
          <Panel id="progress" title="Progress">
            <RequestTimeline request={request} />
          </Panel>
          <Panel id="pickup" title="Pickup">
            <Facts
              items={[
                { label: "Address", value: `${pickup.address}, ${pickup.area.name}, ${pickup.area.city}` },
                { label: "Preferred time", value: `${formatDate(pickup.preferredDate)}, ${formatSlot(pickup.preferredSlot)}` },
                {
                  label: "Scheduled for",
                  value: schedule ? `${formatDate(schedule.date)}, ${formatSlot(schedule.slot)}` : "Not scheduled yet",
                },
                { label: "Instructions", value: pickup.instructions },
                { label: "Customer", value: role === "CUSTOMER" ? undefined : contact(customer) },
                {
                  label: "Operator",
                  value: role === "OPERATOR" ? undefined : operator ? contact(operator) : "Not assigned yet",
                },
              ]}
            />
          </Panel>
          {collected && (
            <Panel id="collection" title="Collection">
              <Facts
                items={[
                  { label: "Collected on", value: formatDate(collected.date) },
                  { label: "Notes", value: collected.notes ?? "None" },
                  {
                    label: "Proof photo",
                    value: collected.proofImage && (
                      <a href={collected.proofImage} target="_blank" rel="noreferrer">
                        <Image
                          src={collected.proofImage}
                          alt="Collected waste, opens full size"
                          width={320}
                          height={240}
                          className="mt-1 aspect-[4/3] w-full max-w-80 rounded-md border object-cover"
                        />
                      </a>
                    ),
                  },
                ]}
              />
            </Panel>
          )}
        </div>
      </div>
    </>
  );
}
