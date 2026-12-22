import { Textarea } from "@/components/ui/textarea";
import { describe, FieldFrame, type FieldInfo } from "./field-frame";

export function TextareaField({
  id,
  label,
  hint,
  error,
  ...props
}: FieldInfo & React.ComponentProps<typeof Textarea>) {
  const info = { id, label, hint, error };
  return (
    <FieldFrame {...info}>
      <Textarea rows={3} {...describe(info)} {...props} />
    </FieldFrame>
  );
}
