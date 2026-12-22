export function EmptyState({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-start gap-4 px-5 py-10">
      <div>
        <p className="font-heading text-lg font-semibold">{title}</p>
        <p className="mt-1 max-w-[60ch] text-muted-foreground">{text}</p>
      </div>
      {children}
    </div>
  );
}
