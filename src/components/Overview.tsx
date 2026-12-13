import { ArrowRight } from 'lucide-react';
import { days, routeStops } from '../data/itinerary';
import { formatDistance } from '../lib/geo';
import { routeTotals } from '../lib/route';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Overview() {
  return (
    <section id="overview" aria-labelledby="overview-title" className="mx-auto max-w-6xl px-4 py-24 md:px-8 md:py-32">
      <Reveal>
        <SectionHeading
          id="overview"
          eyebrow="Overview"
          title="Three chapters, one Cebu journey."
          description="Follow ten stops across technology, hospitality, local heritage, and astronomy. Each day offers a different way to understand the people and systems that make Cebu distinctive."
        />
      </Reveal>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {days.map((day, index) => (
          <Reveal key={day.id} delay={index * 0.1} className="h-full">
            <a
              href={`#${day.id}`}
              className="group flex h-full flex-col rounded-3xl bg-ink/5 p-6 transition-all duration-600 ease-out motion-safe:hover:-translate-y-1 hover:bg-ink/10 hover:shadow-lg hover:shadow-ink/5 focus-visible:outline-2 focus-visible:outline-accent motion-reduce:transition-none"
            >
              <p className="text-sm font-medium text-muted">{day.label}</p>
              <h3 className="mt-2 text-xl font-semibold">{day.title}</h3>
              <p className="mt-2 text-muted">{day.theme}</p>
              <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium text-accent">
                Read the chapter
                <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10">
        <p className="text-sm text-muted">
          The route connects {routeStops.length} stops over approximately {formatDistance(routeTotals.km)} in direct
          distance. Transfer-time figures are rough estimates, not live road directions.
        </p>
      </Reveal>
    </section>
  );
}
