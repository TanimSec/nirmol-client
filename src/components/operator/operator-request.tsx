"use client";

import { useState } from "react";
import { Panel } from "@/components/dashboard/panel";
import { FormMessage } from "@/components/forms/form-message";
import { RequestDetails } from "@/components/requests/request-details";
import { RequestPage } from "@/components/requests/request-page";
import { Button } from "@/components/ui/button";
import { formatSlot } from "@/lib/dates";
import { formatDate, formatMoney } from "@/lib/format";
import type { CollectionRequest } from "@/types/request";
import { CollectForm } from "./collect-form";
import { ConfirmFee } from "./confirm-fee";
import { RecyclingWork } from "./recycling-work";
import { ScheduleForm } from "./schedule-form";

function ScheduledActions({ request }: { request: CollectionRequest }) {
  const [changing, setChanging] = useState(false);
  const { schedule } = request;
  return (
    <>
      <Panel
        id="schedule"
        title="Pickup schedule"
        aside={
          !changing && (
            <Button variant="outline" size="sm" onClick={() => setChanging(true)}>
              Change time
            </Button>
          )
        }
      >
        {changing ? (
          <ScheduleForm request={request} onDone={() => setChanging(false)} />
        ) : (
          <p className="text-lg font-medium">
            {schedule && `${formatDate(schedule.date)}, ${formatSlot(schedule.slot)}`}
          </p>
        )}
      </Panel>
      <Panel id="collect" title="Record the collection">
        <CollectForm request={request} />
      </Panel>
    </>
  );
}

/** Only the step that is possible now. Express refuses every other one. */
function Actions({ request }: { request: CollectionRequest }) {
  switch (request.status) {
    case "APPROVED":
      return (
        <Panel id="schedule" title="Confirm the pickup schedule">
          <ScheduleForm request={request} />
        </Panel>
      );
    case "SCHEDULED":
      return <ScheduledActions request={request} />;
    case "COLLECTED":
      return (
        <Panel id="fee" title="Final fee">
          <ConfirmFee request={request} />
        </Panel>
      );
    case "AWAITING_PAYMENT":
      return (
        <FormMessage type="success">
          The customer has been asked to pay {formatMoney(request.finalFee ?? 0)}. You can record the recycling after
          that.
        </FormMessage>
      );
    default:
      return null;
  }
}

export function OperatorRequest() {
  return (
    <RequestPage path="/operator/requests">
      {(request) => (
        <RequestDetails
          request={request}
          role="OPERATOR"
          actions={<Actions request={request} />}
          recycling={request.status === "PAID" ? <RecyclingWork request={request} /> : undefined}
        />
      )}
    </RequestPage>
  );
}
