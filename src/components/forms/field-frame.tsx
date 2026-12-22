import { Label } from "@/components/ui/label";

export interface FieldInfo {
  id: string;
  label: string;
  hint?: string;
  error?: string;
}

/** What a control needs so that its error or hint is announced with it. */
export const describe = ({ id, hint, error }: FieldInfo) => ({
  id,
  "aria-invalid": Boolean(error),
  "aria-describedby": (error ?? hint) ? `${id}-note` : undefined,
});

/** Label above, note below, the same for every kind of control. */
export function FieldFrame({ id, label, hint, error, children }: FieldInfo & { children: React.ReactNode }) {
  const note = error ?? hint;
  return (
    <div className="min-w-0 space-y-2">
      <Label htmlFor={id} className="text-[0.9375rem]">
        {label}
      </Label>
      {children}
      {note && (
        <p id={`${id}-note`} className={error ? "text-sm text-bad" : "text-sm text-muted-foreground"}>
          {note}
        </p>
      )}
    </div>
  );
}
