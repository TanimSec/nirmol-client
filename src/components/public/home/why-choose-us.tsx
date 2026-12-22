import Image from "next/image";

const reasons = [
  {
    title: "You pay for actual weight",
    text: "The price per kilogram is fixed on the day you book. The final fee is that price times the weight we record.",
  },
  {
    title: "One named operator per pickup",
    text: "You see who is coming, on which date and in which time slot, before anyone arrives.",
  },
  {
    title: "Every step has a status",
    text: "Follow a request from submitted to recycled, with a notification each time it moves.",
  },
  {
    title: "A recycling record for each load",
    text: "After sorting, you see how many kilograms were recyclable and how many were not.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="border-y bg-card" aria-labelledby="why-title">
      <div className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
        <div className="relative min-h-80 overflow-hidden rounded-lg lg:min-h-full">
          <Image
            src="/images/yard.jpg"
            alt="A forklift driver stacking bales of cardboard in a recycling yard"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 id="why-title" className="type-section">
            Why choose Nirmol for your waste
          </h2>
          <dl className="mt-8 divide-y border-t">
            {reasons.map((reason) => (
              <div key={reason.title} className="py-5">
                <dt className="text-lg font-semibold tracking-tight">{reason.title}</dt>
                <dd className="mt-1.5 max-w-[54ch] text-muted-foreground">{reason.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
