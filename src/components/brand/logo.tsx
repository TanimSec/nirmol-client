import { cn } from "cn";
import { site } from "@/config/site";

/** Three lines arrive together and leave apart: the sorting line in its smallest form. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-8", className)}>
      <rect width="32" height="32" rx="7" fill="var(--forest)" />
      <g fill="none" strokeWidth="3" strokeLinecap="round">
        <path d="M6 13h5c5 0 5-5 10-5h5" stroke="#f2b632" />
        <path d="M6 16h20" stroke="#faf8f5" />
        <path d="M6 19h5c5 0 5 5 10 5h5" stroke="#6fd0b9" />
      </g>
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="font-heading text-[1.375rem] leading-none font-semibold tracking-[-0.035em]">
        {site.name}
      </span>
    </span>
  );
}
