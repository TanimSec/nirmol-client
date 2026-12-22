import { Input } from "@/components/ui/input";
import { describe, FieldFrame, type FieldInfo } from "./field-frame";

export function Field({
  id,
  label,
  hint,
  error,
  trailing,
  ...props
}: FieldInfo & { trailing?: React.ReactNode } & React.ComponentProps<typeof Input>) {
  const info = { id, label, hint, error };
  return (
    <FieldFrame {...info}>
      <div className="relative">
        <Input {...describe(info)} {...props} />
        {trailing}
      </div>
    </FieldFrame>
  );
}
