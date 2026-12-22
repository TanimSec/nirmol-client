export interface LegalSection {
  title: string;
  text: string[];
}

export function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: LegalSection[] }) {
  return (
    <div className="wrap grid gap-x-16 gap-y-10 py-14 md:py-20 lg:grid-cols-[1fr_1.8fr]">
      <div>
        <h1 className="text-4xl md:text-5xl">{title}</h1>
        <p className="mt-4 text-muted-foreground">Last updated {updated}</p>
      </div>
      <div className="max-w-[66ch] space-y-10">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-2xl">{section.title}</h2>
            {section.text.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
