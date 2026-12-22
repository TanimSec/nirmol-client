import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";

export function PageHeader({
  title,
  text,
  back,
  children,
}: {
  title: React.ReactNode;
  text?: React.ReactNode;
  back?: { href: string; label: string };
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-6">
      {back && (
        <Link
          href={back.href}
          className="mb-3 inline-flex items-center gap-1.5 py-1 text-[0.9375rem] font-medium text-forest underline-offset-4 hover:underline"
        >
          <ArrowLeftIcon aria-hidden="true" className="size-4" /> {back.label}
        </Link>
      )}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <div>
          <h1 className="text-[1.75rem]">{title}</h1>
          {text && <p className="mt-2 max-w-[65ch] text-muted-foreground">{text}</p>}
        </div>
        {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
      </div>
    </div>
  );
}
