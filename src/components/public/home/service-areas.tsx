import type { Area } from "@/types/catalog";

export function ServiceAreas({ areas }: { areas: Area[] }) {
  const byCity = Map.groupBy(areas, (area) => area.city);

  return (
    <section className="border-t bg-card" aria-labelledby="areas-title">
      <div className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <h2 id="areas-title" className="type-section">
            Areas we collect from
          </h2>
          <p className="mt-4 max-w-[42ch] text-lg text-muted-foreground">
            Choose one of these areas when you book. New areas appear here as soon as they open.
          </p>
        </div>
        <div className="grid gap-10 sm:grid-cols-2">
          {areas.length === 0 && (
            <p className="text-muted-foreground">Our first areas open soon. Please check again.</p>
          )}
          {[...byCity].map(([city, cityAreas]) => (
            <div key={city}>
              <h3 className="border-b pb-3 text-base text-muted-foreground">{city}</h3>
              <ul>
                {cityAreas.map((area) => (
                  <li key={area.id} className="border-b py-3 text-xl font-medium tracking-tight">
                    {area.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
