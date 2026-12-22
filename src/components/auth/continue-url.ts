/** The server checks `next` there, so it can be passed on as it is. */
export const continueUrl = (next?: string) =>
  next ? `/continue?${new URLSearchParams({ next })}` : "/continue";
