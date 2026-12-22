import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PageMeta } from "@/types/list";

export function Pager({ meta, onPage }: { meta: PageMeta; onPage: (page: number) => void }) {
  if (meta.total === 0) return null;
  const first = (meta.page - 1) * meta.limit + 1;
  return (
    <nav
      aria-label="Pages"
      className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3 sm:px-5"
    >
      <p className="tnum text-[0.9375rem] text-muted-foreground" aria-live="polite">
        {first} to {Math.min(meta.total, first + meta.limit - 1)} of {meta.total}
      </p>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" aria-label="Previous page" disabled={meta.page <= 1} onClick={() => onPage(meta.page - 1)}>
          <ChevronLeftIcon />
        </Button>
        <span className="tnum px-1 text-[0.9375rem]">
          Page {meta.page} of {meta.pages}
        </span>
        <Button variant="outline" size="icon" aria-label="Next page" disabled={meta.page >= meta.pages} onClick={() => onPage(meta.page + 1)}>
          <ChevronRightIcon />
        </Button>
      </div>
    </nav>
  );
}
