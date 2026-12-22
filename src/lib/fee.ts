/**
 * Same rounding as the server: weight in hundredths of a kg times price in poisha,
 * rounded once per line. Whole numbers avoid errors such as 0.1 + 0.2.
 */
export function estimateFee(lines: { kg: number; pricePerKg: number }[]) {
  const poisha = lines.reduce(
    (sum, line) =>
      sum + Math.round((Math.round(line.kg * 100) * Math.round(line.pricePerKg * 100)) / 100),
    0,
  );
  return poisha / 100;
}
