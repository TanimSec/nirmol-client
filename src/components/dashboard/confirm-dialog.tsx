"use client";

import { useState } from "react";
import { FormMessage } from "@/components/forms/form-message";
import { SubmitButton } from "@/components/forms/submit-button";
import { TextareaField } from "@/components/forms/textarea-field";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { messageOf } from "@/lib/use-api";

export interface ConfirmProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  text: React.ReactNode;
  confirm: string;
  busyLabel: string;
  isDestructive?: boolean;
  reason?: { label: string; min: number };
  onConfirm: (reason: string) => Promise<unknown>;
}

function ConfirmForm({ onOpenChange, title, text, confirm, busyLabel, isDestructive, reason, onConfirm }: ConfirmProps) {
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  const [reasonError, setReasonError] = useState<string>();

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (reason && value.trim().length < reason.min) {
      setReasonError(`Enter at least ${reason.min} characters`);
      return;
    }
    setBusy(true);
    setError(undefined);
    try {
      await onConfirm(value.trim());
      onOpenChange(false);
    } catch (problem) {
      setError(messageOf(problem));
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <AlertDialogHeader>
        <AlertDialogTitle className="text-xl">{title}</AlertDialogTitle>
        <AlertDialogDescription className="text-base">{text}</AlertDialogDescription>
      </AlertDialogHeader>
      {reason && (
        <TextareaField
          id="confirm-reason"
          label={reason.label}
          value={value}
          maxLength={300}
          error={reasonError}
          onChange={(event) => {
            setValue(event.target.value);
            setReasonError(undefined);
          }}
        />
      )}
      {error && <FormMessage type="error">{error}</FormMessage>}
      <AlertDialogFooter>
        <AlertDialogCancel disabled={busy}>Go back</AlertDialogCancel>
        <SubmitButton size="default" busy={busy} busyLabel={busyLabel} variant={isDestructive ? "destructive" : "default"}>
          {confirm}
        </SubmitButton>
      </AlertDialogFooter>
    </form>
  );
}

/** Asks before something that cannot be undone. Stays open and explains when the server refuses. */
export function ConfirmDialog(props: ConfirmProps) {
  return (
    <AlertDialog open={props.open} onOpenChange={props.onOpenChange}>
      <AlertDialogContent>{props.open && <ConfirmForm {...props} />}</AlertDialogContent>
    </AlertDialog>
  );
}
