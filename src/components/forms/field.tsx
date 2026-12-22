import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/** A labelled input. The error and hint are announced together with the field. */
export function Field({
  id,
  label,
  hint,
  error,
  ...props
}: { id: string; label: string; hint?: string; error?: string } & React.ComponentProps<typeof Input>) {
  const note = error ?? hint;
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-[0.9375rem]">
        {label}
      </Label>
      <Input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={note ? `${id}-note` : undefined}
        {...props}
      />
      {note && (
        <p id={`${id}-note`} className={error ? "text-sm text-bad" : "text-sm text-muted-foreground"}>
          {note}
        </p>
      )}
    </div>
  );
}
