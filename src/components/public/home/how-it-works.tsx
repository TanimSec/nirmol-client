import { SortingLine } from "./sorting-line";
import { StepArt, type StepArtName } from "./step-art";

const steps: { art: StepArtName; title: string; text: string }[] = [
  {
    art: "request",
    title: "You submit a request",
    text: "Pick categories, estimate the weight, and choose a date and time slot.",
  },
  {
    art: "approve",
    title: "We approve it",
    text: "An admin checks the request and assigns an operator to it.",
  },
  {
    art: "collect",
    title: "The operator collects",
    text: "Your waste is weighed by category and the weight is recorded.",
  },
  {
    art: "pay",
    title: "You pay the fee",
    text: "The final fee uses the recorded weight. Pay online by card or mobile banking.",
  },
  {
    art: "recycle",
    title: "It is sorted and recycled",
    text: "Each category goes its own way, and the result appears in your account.",
  },
];

export function HowItWorks() {
  return (
    <section className="wrap py-20 md:py-28" aria-labelledby="how-title">
      <h2 id="how-title" className="type-section max-w-2xl">
        How a pickup works, from your door to the recycler
      </h2>
      <div className="mt-10 hidden md:block">
        <SortingLine />
      </div>
      <ol className="mt-8 grid gap-10 md:mt-6 md:grid-cols-5 md:gap-6">
        {steps.map((step) => (
          <li key={step.title} className="flex gap-6 md:block">
            <div className="shrink-0">
              <StepArt name={step.art} />
            </div>
            <div>
              <h3 className="text-lg md:mt-5">{step.title}</h3>
              <p className="mt-2 text-[0.9375rem] text-muted-foreground">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
