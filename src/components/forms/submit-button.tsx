import { LoaderCircleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SubmitButton({
  busy,
  busyLabel,
  children,
  ...props
}: { busy: boolean; busyLabel: string } & React.ComponentProps<typeof Button>) {
  return (
    <Button type="submit" size="lg" disabled={busy} {...props}>
      {busy && <LoaderCircleIcon aria-hidden="true" className="animate-spin" />}
      {busy ? busyLabel : children}
    </Button>
  );
}
