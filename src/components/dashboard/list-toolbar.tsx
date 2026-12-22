"use client";

import { SearchIcon, XIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ListParams } from "@/lib/use-list-params";

function SearchBox({ label, params }: { label: string; params: ListParams }) {
  const current = params.get("q");
  const [text, setText] = useState(current);
  const [sent, setSent] = useState(current);

  // The address changed without typing: back, forward or "Clear filters".
  if (current !== sent) {
    setSent(current);
    setText(current);
  }

  useEffect(() => {
    const value = text.trim();
    if (value === sent) return;
    const timer = setTimeout(() => {
      setSent(value);
      params.set({ q: value }, { replace: true });
    }, 350);
    return () => clearTimeout(timer);
  });

  return (
    <div className="relative min-w-0 flex-[1_1_16rem]">
      <SearchIcon aria-hidden="true" className="absolute top-3.5 left-3.5 size-4 text-muted-foreground" />
      <Input
        type="search"
        aria-label={label}
        placeholder={label}
        maxLength={80}
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="pl-10"
      />
    </div>
  );
}

export interface Filter {
  param: string;
  label: string;
  /** Shown when nothing is chosen. Sorting has no such entry, because one order always applies. */
  all?: string;
  fallback?: string;
  options: { value: string; label: string }[];
}

const ALL = "all";

function FilterSelect({ filter, params }: { filter: Filter; params: ListParams }) {
  return (
    <Select
      value={params.get(filter.param) || (filter.fallback ?? ALL)}
      onValueChange={(value) =>
        params.set({ [filter.param]: value === ALL || value === filter.fallback ? undefined : value })
      }
    >
      <SelectTrigger aria-label={filter.label} className="w-full min-w-0 flex-[1_1_8.5rem] sm:max-w-56">
        <SelectValue />
      </SelectTrigger>
      <SelectContent position="popper">
        {filter.all && <SelectItem value={ALL}>{filter.all}</SelectItem>}
        {filter.options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function ListToolbar({
  search,
  filters,
  params,
  children,
}: {
  search: string;
  filters: Filter[];
  params: ListParams;
  children?: React.ReactNode;
}) {
  return (
    <div role="search" className="flex flex-wrap items-center gap-2.5 border-b p-4 sm:px-5">
      <SearchBox label={search} params={params} />
      {filters.map((filter) => (
        <FilterSelect key={filter.param} filter={filter} params={params} />
      ))}
      {children}
      {params.hasFilters && (
        <Button variant="ghost" onClick={params.clear}>
          <XIcon /> Clear filters
        </Button>
      )}
    </div>
  );
}
