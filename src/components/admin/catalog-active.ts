import { refreshCatalog } from "@/app/actions";

/** Categories, areas and centers keep the same `isActive` field. */
export const catalogActive = {
  param: "isActive",
  on: "true",
  off: "false",
  is: (item: { isActive: boolean }) => item.isActive,
  body: (isActive: boolean) => ({ isActive }),
};

/** The public pages would otherwise show the old list for up to a minute, which is no reason to report a failed save. */
export const refreshPublicPages = () => refreshCatalog().catch(() => undefined);
