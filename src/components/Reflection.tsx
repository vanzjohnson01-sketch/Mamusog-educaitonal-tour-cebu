import { Archive, Landmark, Lightbulb } from 'lucide-react';
import { days } from '../data/itinerary';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const takeaways = [
  { icon: Landmark, title: 'See how we live together', text: days[0].learningObjectives[0] },
  { icon: Lightbulb, title: 'Stay curious about how things work', text: days[1].learningObjectives[0] },
  { icon: Archive, title: 'Keep the past in conversation', text: days[2].learningObjectives[0] },
];

export default function Reflection() {
  return (
    <section
      id="reflection"
      aria-labelledby="reflection-title"
      className="border-t border-ink/10 bg-[#eeece4]"
    >
      <div className="mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
        <Reveal>
          <SectionHeading
            id="reflection"
            eyebrow="The last page · Take it with you"
            title="What stays after the last stop."
            description="Each chapter left us with a question. Together, they changed how we look at the places and systems we move through every day."
          />
        </Reveal>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {days.map((day, index) => (
            <li key={day.id}>
              <Reveal delay={index * 0.1} className="h-full">
                <blockquote className="flex h-full flex-col rounded-[1.75rem] bg-canvas p-7 ring-1 ring-ink/10">
                  <cite className="text-xs font-semibold tracking-[0.14em] text-accent uppercase not-italic">{`${day.label} · ${day.title}`}</cite>
                  <p className="mt-5 text-xl leading-snug text-pretty">“{day.reflection}”</p>
                </blockquote>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-20">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">Three things we carry</p>
            <h3 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-balance md:text-4xl">
              A wider view, built one question at a time.
            </h3>
          </Reveal>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {takeaways.map(({ icon: Icon, title, text }, index) => (
              <li key={title}>
                <Reveal delay={index * 0.08} className="h-full">
                  <article className="h-full rounded-[1.5rem] border border-ink/10 bg-canvas/70 p-6">
                    <span className="grid size-11 place-items-center rounded-full bg-ink text-canvas">
                      <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <h4 className="mt-6 text-lg font-semibold">{title}</h4>
                    <p className="mt-2 text-sm text-muted">{text}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <Reveal>
          <div className="paper-grain mt-16 flex flex-col gap-6 rounded-[2rem] bg-ink p-8 text-canvas md:flex-row md:items-end md:justify-between md:p-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-canvas/60 uppercase">The journey, in brief</p>
              <p className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-balance md:text-4xl">
                Ten stops. Three chapters. A wider view of Cebu.
              </p>
            </div>
            <p className="max-w-xs text-sm text-canvas/70">
              The best souvenirs are the questions we keep asking after we get home.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
