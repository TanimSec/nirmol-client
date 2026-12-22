/** The same slots and calendar as nirmol-server/src/lib/dates.ts. Days are YYYY-MM-DD in Dhaka time. */
export const TIME_SLOTS = ["08:00-10:00", "10:00-12:00", "12:00-14:00", "14:00-16:00", "16:00-18:00"] as const;

const dayFormat = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" });

export const dayInDhaka = (date: Date) => dayFormat.format(date);
export const today = () => dayInDhaka(new Date());

export function daysFromToday(days: number) {
  const date = new Date(`${today()}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

const hour = (time: string) => {
  const value = Number(time.slice(0, 2));
  return `${value % 12 || 12} ${value < 12 ? "am" : "pm"}`;
};

/** "08:00-10:00" becomes "8 am to 10 am". */
export const formatSlot = (slot: string) => slot.split("-").map(hour).join(" to ");

export const slotOptions = TIME_SLOTS.map((slot) => ({ value: slot, label: formatSlot(slot) }));
