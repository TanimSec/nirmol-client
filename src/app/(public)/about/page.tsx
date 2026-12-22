import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/public/page-intro";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "About us",
  description: "Why Nirmol collects sorted waste in Dhaka, and what each person does during a pickup.",
};

const people = [
  {
    title: "You sort and book",
    text: "Keep categories apart at home or at work, estimate the weight and choose a time.",
  },
  {
    title: "Our office plans the route",
    text: "An admin checks each request, approves it and assigns an operator who works in your area.",
  },
  {
    title: "The operator weighs and collects",
    text: "The weight of each category goes straight into your request, with a photo when it helps.",
  },
  {
    title: "The recycling center takes over",
    text: "After payment, we record how much could be recycled, and you can read it in your account.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro title="We collect waste that is already sorted, so more of it gets recycled">
        {site.nameBangla} (Nirmol) is Bangla for clean and pure. We serve homes and businesses in
        Dhaka.
      </PageIntro>
      <div className="wrap">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg sm:aspect-[21/9]">
          <Image
            src="/images/yard.jpg"
            alt="Sorted material at a recycling center"
            fill
            loading="eager"
            sizes="(min-width: 1280px) 78rem, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <section className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-16" aria-labelledby="why-title">
        <h2 id="why-title" className="type-section">
          Why sorting comes first
        </h2>
        <div className="max-w-[62ch] space-y-5 text-lg text-muted-foreground">
          <p>
            Paper, metal, glass and plastic can become new material when they arrive clean and
            separate. Once they are mixed with food waste, much of that chance is gone.
          </p>
          <p>
            Sorting is easiest where the waste is made. That is why Nirmol prices every category on
            its own and weighs each one in front of you.
          </p>
          <p>
            You also see the result. Each finished pickup shows the recyclable and non-recyclable
            weight, so you know what your sorting achieved.
          </p>
        </div>
      </section>

      <section className="border-t bg-card" aria-labelledby="who-title">
        <div className="wrap py-20 md:py-28">
          <h2 id="who-title" className="type-section max-w-2xl">
            Who does what in a pickup
          </h2>
          <ol className="mt-10 grid gap-x-10 border-t md:grid-cols-2">
            {people.map((person) => (
              <li key={person.title} className="border-b py-7">
                <h3 className="text-xl">{person.title}</h3>
                <p className="mt-2 max-w-[50ch] text-muted-foreground">{person.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/dashboard/request-pickup">Request Pickup</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={`mailto:${site.email}`}>Email us</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
