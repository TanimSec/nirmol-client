"use client";

import { ImagePlusIcon, LoaderCircleIcon, Trash2Icon } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { messageOf } from "@/lib/use-api";
import { FieldFrame, type FieldInfo } from "./field-frame";

const TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_BYTES = 3 * 1024 * 1024;

/** Uploads as soon as a file is chosen, so the form itself only carries the address. The API checks the file again. */
export function ImageField({
  purpose,
  value,
  onChange,
  onBusyChange,
  canRemove = true,
  ...info
}: FieldInfo & {
  purpose: "category" | "waste" | "proof" | "profile";
  value?: string | null;
  onChange: (url: string | undefined) => void;
  /** Lets the form wait, so it is never sent while its picture is still on the way. */
  onBusyChange?: (busy: boolean) => void;
  canRemove?: boolean;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string>();

  async function upload(file: File | undefined) {
    if (!file) return;
    if (!TYPES.includes(file.type)) return setProblem("Use a JPG, PNG or WebP image");
    if (file.size > MAX_BYTES) return setProblem("Use an image smaller than 3 MB");
    setProblem(undefined);
    setBusy(true);
    onBusyChange?.(true);
    try {
      const body = new FormData();
      body.append("image", file);
      const { data } = await api<{ url: string }>(`/uploads/${purpose}`, { method: "POST", body });
      onChange(data.url);
    } catch (error) {
      setProblem(messageOf(error));
    } finally {
      setBusy(false);
      onBusyChange?.(false);
    }
  }

  return (
    <FieldFrame {...info} hint={info.hint ?? "JPG, PNG or WebP, up to 3 MB"} error={problem ?? info.error}>
      <div className="flex flex-wrap items-center gap-3">
        {value && (
          <Image src={value} alt="Chosen picture" width={88} height={66} className="h-16.5 w-22 rounded-md border object-cover" />
        )}
        <input
          ref={input}
          id={info.id}
          type="file"
          accept={TYPES.join(",")}
          aria-describedby={`${info.id}-note`}
          className="sr-only"
          tabIndex={-1}
          onChange={(event) => {
            void upload(event.target.files?.[0]);
            // So that choosing the same file again after an error still counts.
            event.target.value = "";
          }}
        />
        <Button variant="outline" type="button" disabled={busy} onClick={() => input.current?.click()}>
          {busy ? <LoaderCircleIcon className="animate-spin" /> : <ImagePlusIcon />}
          {busy ? "Uploading…" : value ? "Replace" : "Choose an image"}
        </Button>
        {value && canRemove && !busy && (
          <Button variant="ghost" type="button" onClick={() => onChange(undefined)}>
            <Trash2Icon /> Remove
          </Button>
        )}
      </div>
    </FieldFrame>
  );
}
