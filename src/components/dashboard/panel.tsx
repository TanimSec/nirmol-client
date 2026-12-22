import { cn } from "cn";

/** A titled white block, the one container used in all dashboards. */
export function Panel({
  id,
  title,
  aside,
  flush = false,
  className,
  children,
}: {
  id: string;
  title: string;
  aside?: React.ReactNode;
  /** Lets a table or list reach the edges. */
  flush?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={`${id}-title`} className={cn("min-w-0 overflow-hidden rounded-lg border bg-card", className)}>
      <div className="flex min-h-14 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b px-4 py-3 sm:px-5">
        <h2 id={`${id}-title`} className="text-lg">
          {title}
        </h2>
        {aside}
      </div>
      <div className={flush ? "" : "p-4 sm:p-5"}>{children}</div>
    </section>
  );
}
