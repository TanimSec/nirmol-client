const money = new Intl.NumberFormat("en-BD", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  trailingZeroDisplay: "stripIfInteger",
});
const weight = new Intl.NumberFormat("en-BD", { maximumFractionDigits: 2 });

export const formatMoney = (amount: number) => `৳${money.format(amount)}`;
export const formatKg = (kg: number) => `${weight.format(kg)} kg`;

export const formatDate = (value: string | Date) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  }).format(new Date(value));
