export function PageIntro({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="wrap grid items-end gap-x-16 gap-y-5 pt-14 pb-12 md:pt-20 lg:grid-cols-[1.35fr_1fr]">
      <h1 className="text-[clamp(2.25rem,1.6rem+2.6vw,3.75rem)] leading-[1.05]">{title}</h1>
      <p className="max-w-[48ch] text-lg text-muted-foreground">{children}</p>
    </div>
  );
}
