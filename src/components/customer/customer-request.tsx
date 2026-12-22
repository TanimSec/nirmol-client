"use client";

import Link from "next/link";
import { Panel } from "@/components/dashboard/panel";
import { FormMessage } from "@/components/forms/form-message";
import { CancelRequest } from "@/components/requests/cancel-request";
import { RequestDetails } from "@/components/requests/request-details";
import { RequestPage } from "@/components/requests/request-page";
import { formatMoney } from "@/lib/format";
import { isBeforeCollection } from "@/types/request";
import { PayButton } from "./pay-button";

export function CustomerRequest() {
  return (
    <RequestPage path="/customer/requests">
      {(request) => (
        <RequestDetails
          request={request}
          role="CUSTOMER"
          buttons={
            isBeforeCollection(request.status) && <CancelRequest request={request} path="/customer/requests" />
          }
          actions={
            request.status === "AWAITING_PAYMENT" &&
            request.finalFee !== undefined && (
              <Panel id="payment" title="Payment due">
                <div className="space-y-4">
                  {request.paymentStatus === "FAILED" && (
                    <FormMessage type="error">Your last payment did not go through. You can try again.</FormMessage>
                  )}
                  <div>
                    <p className="text-4xl font-semibold tracking-tight">{formatMoney(request.finalFee)}</p>
                    <p className="mt-2 max-w-[60ch] text-muted-foreground">
                      This is the weight we recorded multiplied by the prices from the day of your request. You pay on
                      the SSLCommerz page by card, bKash, Nagad or bank.
                    </p>
                  </div>
                  <PayButton requestId={request.id}>Pay now</PayButton>
                  {request.paymentStatus === "PENDING" && (
                    <p className="text-muted-foreground">
                      Already paid? Open the attempt in{" "}
                      <Link href="/dashboard/payments" className="font-medium text-forest underline underline-offset-4">
                        Payments
                      </Link>{" "}
                      and check its status.
                    </p>
                  )}
                </div>
              </Panel>
            )
          }
        />
      )}
    </RequestPage>
  );
}
