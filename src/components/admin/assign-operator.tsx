"use client";

import { useState } from "react";
import { FormMessage } from "@/components/forms/form-message";
import { SelectField } from "@/components/forms/select-field";
import { SubmitButton } from "@/components/forms/submit-button";
import { messageOf, useApi, useSend } from "@/lib/use-api";
import type { OperatorRow } from "@/types/admin";
import type { PageMeta } from "@/types/list";
import type { CollectionRequest } from "@/types/request";

/** Approves a new request, or gives an approved one to someone else. */
export function AssignOperator({ request }: { request: CollectionRequest }) {
  const send = useSend();
  // shortcut: the first 50 active operators, use a searchable picker beyond that.
  const operators = useApi<OperatorRow[], PageMeta>("/admin/operators?status=ACTIVE&limit=50");
  const [chosen, setChosen] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  const [fieldError, setFieldError] = useState<string>();
  const isNew = request.status === "REQUESTED";
  const others = (operators.data?.data ?? []).filter(({ id }) => id !== request.operator?.id);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!chosen) return setFieldError("Choose an operator");
    setBusy(true);
    setError(undefined);
    try {
      await send("PATCH", `/admin/requests/${request.id}/${isNew ? "approve" : "reassign"}`, { operator: chosen });
      setChosen("");
    } catch (problem) {
      setError(messageOf(problem));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {(error || operators.error) && <FormMessage type="error">{error ?? messageOf(operators.error)}</FormMessage>}
      {operators.data && others.length === 0 ? (
        <p className="text-muted-foreground">
          {isNew ? "There is no active operator yet. Add one first." : "There is no other active operator."}
        </p>
      ) : (
        <>
          <div className="max-w-md">
            <SelectField
              id="operator"
              label={isNew ? "Operator" : "New operator"}
              placeholder={operators.isPending ? "Loading operators…" : "Choose an operator"}
              disabled={operators.isPending}
              hint="Open requests are shown next to each name."
              error={fieldError}
              value={chosen}
              onChange={(value) => {
                setChosen(value);
                setFieldError(undefined);
              }}
              options={others.map(({ id, name, openRequests }) => ({ value: id, label: `${name} (${openRequests} open)` }))}
            />
          </div>
          <SubmitButton size="default" busy={busy} busyLabel="Saving…">
            {isNew ? "Approve and assign" : "Reassign"}
          </SubmitButton>
        </>
      )}
    </form>
  );
}
