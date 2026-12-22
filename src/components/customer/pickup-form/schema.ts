import { z } from "zod";
import { addKg } from "@/components/requests/weights";
import { daysFromToday } from "@/lib/dates";
import { phoneSchema } from "@/lib/validation";

const MIN_TOTAL_KG = 1;
const twoDecimals = (value: number) => Math.abs(value * 100 - Math.round(value * 100)) < 1e-6;

/** The same limits as nirmol-server/src/modules/requests/request.schema.ts, which has the last word. */
export const pickupSchema = z.object({
  items: z
    .array(
      z.object({
        category: z.string(),
        estimatedKg: z
          .number("Enter the weight in kilograms")
          .min(0.1, "Enter at least 0.1 kg")
          .max(10_000, "Enter 10,000 kg or less")
          .refine(twoDecimals, "Use at most two decimals"),
        description: z.string().trim().max(300, "Use 300 characters or fewer"),
        wasteImage: z.string().optional(),
      }),
    )
    .min(1, "Choose at least one category"),
  phone: phoneSchema,
  pickup: z.object({
    address: z.string().trim().min(8, "Enter the house, road and block").max(300, "Use 300 characters or fewer"),
    area: z.string().min(1, "Choose your area"),
    preferredDate: z
      .string()
      .min(1, "Choose a date")
      .refine((day) => day >= daysFromToday(1), "Choose tomorrow or a later date")
      .refine((day) => day <= daysFromToday(60), "Choose a date within the next 60 days"),
    preferredSlot: z.string().min(1, "Choose a time"),
    instructions: z.string().trim().max(500, "Use 500 characters or fewer"),
  }),
});

export type PickupValues = z.input<typeof pickupSchema>;

/** Checked with the weights, because no single field is wrong. */
export const isTooLight = (items: PickupValues["items"]) =>
  addKg(items.map((item) => item.estimatedKg || 0)) < MIN_TOTAL_KG;

/** Empty optional text is left out instead of being saved as "". */
export const toRequestBody = ({ items, pickup }: z.output<typeof pickupSchema>) => ({
  items: items.map(({ description, ...item }) => ({ ...item, ...(description && { description }) })),
  pickup: { ...pickup, instructions: pickup.instructions || undefined },
});
