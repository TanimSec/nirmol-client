import Image from "next/image";
import { streamVar, type StreamColor } from "@/lib/streams";

const habits: { stream: StreamColor; title: string; text: string }[] = [
  {
    stream: "paper",
    title: "Keep paper dry",
    text: "Wet or oily paper cannot be pulped into new paper. Store it away from the kitchen bin.",
  },
  {
    stream: "metal",
    title: "Rinse cans before you store them",
    text: "Aluminium can be melted and reused again and again. A quick rinse keeps pests away.",
  },
  {
    stream: "plastic",
    title: "Empty and flatten bottles",
    text: "Liquid adds weight you pay for. Flat bottles also take less room until pickup day.",
  },
  {
    stream: "ewaste",
    title: "Never bin a battery",
    text: "Damaged batteries can catch fire. Tape the ends and hand them over with your e-waste.",
  },
];

export function Awareness() {
  return (
    <section className="bg-forest text-ground" aria-labelledby="awareness-title">
      <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="flex flex-col">
          <h2 id="awareness-title" className="type-section">
            Four sorting habits that keep waste recyclable
          </h2>
          <p className="mt-4 max-w-[46ch] text-lg text-[#d8e5dd]">
            Clean, dry and separate material can be recycled. Mixed with wet waste, much of it cannot.
          </p>
          <div className="relative mt-8 min-h-64 flex-1 overflow-hidden rounded-lg">
            <Image
              src="/images/cans.jpg"
              alt="A wall of baled drink cans at a recycling facility"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <ul className="divide-y divide-white/20 border-y border-white/20">
          {habits.map((habit) => (
            <li key={habit.title} className="grid grid-cols-[auto_1fr] gap-x-5 py-7">
              <span
                aria-hidden="true"
                className="mt-2 h-3 w-9 rounded-full border border-white/70"
                style={{ background: streamVar(habit.stream) }}
              />
              <div>
                <h3 className="text-xl">{habit.title}</h3>
                <p className="mt-2 max-w-[52ch] text-[#d8e5dd]">{habit.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
