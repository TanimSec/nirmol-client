/** Label and value pairs. Entries without a value are left out. */
export function Facts({ items }: { items: { label: string; value: React.ReactNode }[] }) {
  return (
    <dl className="space-y-3.5">
      {items
        .filter((item) => item.value !== undefined && item.value !== null && item.value !== "")
        .map((item) => (
          <div key={item.label}>
            <dt className="text-sm text-muted-foreground">{item.label}</dt>
            <dd className="break-words">{item.value}</dd>
          </div>
        ))}
    </dl>
  );
}
