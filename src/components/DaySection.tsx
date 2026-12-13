import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import type { Day } from '../data/itinerary';
import { galleryImages, routeStops } from '../data/itinerary';
import { legIntoStop } from '../lib/route';
import DestinationCard from './DestinationCard';
import Reveal from './Reveal';
import ScrollImage from './ScrollImage';
import SectionHeading from './SectionHeading';

interface DaySectionProps {
  day: Day;
}

function ListPanel({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-3xl bg-ink/5 p-6">
      <h3 className="text-lg font-semibold">{title}</h3>
      <ul className="mt-4 space-y-3 text-muted">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function DaySection({ day }: DaySectionProps) {
  const firstStopIndex = routeStops.findIndex((stop) => stop.id === day.destinations[0].id);
  const reduceMotion = useReducedMotion();
  const sidePhoto = galleryImages.find((photo) => photo.day === day.id);
  const sidePhotoRef = useRef<HTMLElement>(null);
  const sidePhotoInView = useInView(sidePhotoRef, { once: false, amount: 0.12 });
  const hiddenSidePhoto = reduceMotion ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: 18, scale: 0.98 };

  return (
    <section
      id={day.id}
      aria-labelledby={`${day.id}-title`}
      className="relative flex min-h-[100svh] items-center border-t border-ink/10"
    >
      {sidePhoto && (
        <motion.aside
          ref={sidePhotoRef}
          aria-hidden="true"
          initial={hiddenSidePhoto}
          animate={sidePhotoInView ? { opacity: 1, x: 0, scale: 1 } : hiddenSidePhoto}
          transition={{
            duration: reduceMotion ? 0.01 : 0.65,
            delay: sidePhotoInView ? 0.08 : 0,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ left: 'max(1rem, calc((100vw - 72rem) / 2 + 4rem))' }}
          className="pointer-events-none absolute top-1/2 z-0 hidden w-56 -translate-y-1/2 lg:block"
        >
          <div className="rotate-2 rounded-2xl border border-ink/15 bg-ink/5 p-2">
            <motion.div
              animate={reduceMotion || !sidePhotoInView ? { y: 0 } : { y: [0, -7, 0] }}
              transition={{
                y: {
                  duration: reduceMotion || !sidePhotoInView ? 0.65 : 5,
                  repeat: reduceMotion || !sidePhotoInView ? 0 : Infinity,
                  ease: 'easeInOut',
                },
              }}
            >
              <ScrollImage
                src={sidePhoto.thumbnailSrc}
                alt=""
                loading="lazy"
                decoding="async"
                className="aspect-[3/4] w-full rounded-xl object-cover"
              />
            </motion.div>
            <p className="px-1 pt-2 text-[0.55rem] font-semibold tracking-[0.18em] text-muted uppercase">
              {day.label} · Cebu
            </p>
          </div>
        </motion.aside>
      )}
      <div className="mx-auto w-full max-w-6xl px-4 py-24 md:px-8">
        <Reveal>
          <SectionHeading
            id={day.id}
            eyebrow={`${day.label} · ${day.date}`}
            title={day.title}
            description={`${day.theme}. ${day.summary}`}
          />
        </Reveal>

        <Reveal delay={0.05}>
          <nav aria-label={`${day.label} destinations`} className="mt-8 rounded-3xl border border-ink/10 bg-canvas/70 p-5">
            <p className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">Navigate the stops</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {day.destinations.map((destination) => (
                <li key={destination.id} className="min-w-0 max-w-full">
                  <a
                    href={`#${destination.id}`}
                    className="inline-flex min-w-0 max-w-full items-center gap-2 rounded-full bg-ink/5 px-4 py-2 text-sm transition-colors duration-500 hover:bg-ink/10 focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <span className="shrink-0 text-xs font-semibold text-accent">
                      {String(destination.visitOrder).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 truncate">{destination.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          <div className="space-y-6">
            <Reveal>
              <div className="rounded-3xl bg-ink/5 p-6">
                <h3 className="text-lg font-semibold">Timeline</h3>
                <ol className="relative mt-6 space-y-5 border-l border-ink/15 pl-6">
                  {day.timeline.map((entry) => (
                    <li key={`${entry.step}-${entry.event}`} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute top-1.5 -left-[29px] size-2.5 rounded-full bg-accent ring-4 ring-canvas"
                      />
                      <p className="text-sm font-medium text-accent">Stop {entry.step}</p>
                      <p>{entry.event}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            <Reveal>
              <div className="rounded-3xl bg-ink/5 p-6">
                <h3 className="text-lg font-semibold">Transportation</h3>
                <p className="mt-2 text-muted">{day.transportation}</p>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {day.destinations.map((destination, index) => {
              const stopIndex = firstStopIndex + index;
              return (
                <Reveal key={destination.id} delay={index * 0.1} className="h-full">
                  <DestinationCard
                    destination={destination}
                    leg={legIntoStop(stopIndex)}
                    weather={day.weather}
                  />
                </Reveal>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <Reveal>
            <ListPanel title="Activities" items={day.activities} />
          </Reveal>
          <Reveal delay={0.1}>
            <ListPanel title="Learning objectives" items={day.learningObjectives} />
          </Reveal>
          <Reveal delay={0.2}>
            <blockquote className="h-full rounded-3xl bg-ink/5 p-6">
              <h3 className="text-lg font-semibold">Reflection</h3>
              <p className="mt-4 text-lg text-pretty">{day.reflection}</p>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
