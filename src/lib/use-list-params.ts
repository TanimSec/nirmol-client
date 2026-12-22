import { usePathname, useSearchParams } from "next/navigation";

export type ListParams = ReturnType<typeof useListParams>;

/** Search, filters, sorting and page live in the address, so refresh, back and shared links keep them. */
export function useListParams() {
  const pathname = usePathname();
  const params = useSearchParams();

  function set(changes: Record<string, string | undefined>, { replace = false } = {}) {
    const next = new URLSearchParams(params);
    // Any other change starts again from the first page.
    next.delete("page");
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const url = next.size ? `${pathname}?${next}` : pathname;
    window.history[replace ? "replaceState" : "pushState"](null, "", url);
  }

  return {
    get: (key: string) => params.get(key) ?? "",
    set,
    clear: () => window.history.pushState(null, "", pathname),
    hasFilters: [...params.keys()].some((key) => key !== "page" && key !== "sort"),
    /** For the API: the same address, plus fixed values such as a page size. */
    query: (fixed: Record<string, string> = {}) => {
      const next = new URLSearchParams(params);
      for (const [key, value] of Object.entries(fixed)) next.set(key, value);
      return next.size ? `?${next}` : "";
    },
  };
}
