import { CircleAlertIcon, CircleCheckIcon } from "lucide-react";

export function FormMessage({ type, children }: { type: "error" | "success"; children: React.ReactNode }) {
  const isError = type === "error";
  const Icon = isError ? CircleAlertIcon : CircleCheckIcon;
  return (
    <p
      role={isError ? "alert" : "status"}
      className={`flex gap-2.5 rounded-md px-3.5 py-3 text-[0.9375rem] ${isError ? "bg-bad-wash text-bad" : "bg-good-wash text-good"}`}
    >
      <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      <span>{children}</span>
    </p>
  );
}
