"use client";

import { Panel } from "@/components/dashboard/panel";
import { CancelRequest } from "@/components/requests/cancel-request";
import { RequestDetails } from "@/components/requests/request-details";
import { RequestPage } from "@/components/requests/request-page";
import { isBeforeCollection } from "@/types/request";
import { AssignOperator } from "./assign-operator";
import { RejectRequest } from "./reject-request";
import { RequestPayments } from "./request-payments";

export function AdminRequest() {
  return (
    <RequestPage path="/admin/requests">
      {(request) => {
        const isOpen = isBeforeCollection(request.status);
        return (
          <RequestDetails
            request={request}
            role="ADMIN"
            buttons={
              isOpen && (
                <>
                  <RejectRequest request={request} />
                  <CancelRequest request={request} path="/admin/requests" />
                </>
              )
            }
            actions={
              isOpen && (
                <Panel id="assign" title={request.status === "REQUESTED" ? "Approve and assign" : "Change the operator"}>
                  <AssignOperator key={request.operator?.id} request={request} />
                </Panel>
              )
            }
            extra={request.finalFee !== undefined && <RequestPayments requestId={request.id} />}
          />
        );
      }}
    </RequestPage>
  );
}
