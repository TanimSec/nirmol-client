/** Fixed order: neighbouring colours stay distinguishable for colour-blind readers. */
export const STREAM_COLORS = [
  "paper",
  "metal",
  "glass",
  "plastic",
  "ewaste",
  "organic",
  "other",
] as const;

export type StreamColor = (typeof STREAM_COLORS)[number];

export const streamVar = (stream: StreamColor) => `var(--stream-${stream})`;
