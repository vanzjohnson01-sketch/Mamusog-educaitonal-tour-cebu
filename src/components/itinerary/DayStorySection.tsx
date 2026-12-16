import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bus,
  CheckCircle2,
  Clock,
  CloudSun,
  Compass,
  Lightbulb,
  Quote,
  Sparkles,
} from 'lucide-react';
import type { Day } from '../../constants/itinerary';
import { photosByDestination } from '../../constants/photos';
import { getDayRouteStats } from '../../services/routeService';
import { formatDistance, formatMinutes } from '../../utils/formatters';
import Accordion from '../common/Accordion';
import Reveal from '../common/Reveal';
import DestinationCard from './DestinationCard';

interface DayStorySectionProps {
  day: Day;
  standalone?: boolean;
}

export default function DayStorySection({ day, standalone = false }: DayStorySectionProps) {
  const stats = getDayRouteStats(day.id);
  const photoCount = day.destinations.reduce(
    (sum, dest) => sum + photosByDestination[dest.id].length,
    0,
  );
  const tourArcPercent = Math.round((day.dayNumber / 3) * 100);

  return (
    <section
      id={day.id}
      aria-labelledby={`${day.id}-title`}
      className="relative border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Chapter Header */}
        <Reveal direction="blur">
          <div className="glass-panel relative overflow-hidden rounded-[2.25rem] p-6 sm:p-10">
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gradient-to-br ${day.accentGradient} opacity-15 blur-3xl`}
            />

            <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center rounded-full bg-gradient-to-r ${day.accentGradient} px-4 py-1 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-md`}
                  >
                    {day.label}
                  </span>
                  <span className="rounded-full border border-border bg-surface/70 px-3.5 py-1 text-xs font-medium text-muted">
                    {day.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/70 px-3.5 py-1 text-xs font-medium text-muted">
                    <CloudSun className="size-3.5 text-[#60A5FA]" />
                    {day.weatherNote}
                  </span>
                </div>

                <h2
                  id={`${day.id}-title`}
                  className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl"
                >
                  {day.title}
                </h2>
                <p className="mt-2 text-sm font-semibold text-accent sm:text-base">{day.theme}</p>
                <p className="mt-3 text-base text-muted leading-relaxed">{day.summary}</p>
              </div>

              {!standalone && (
                <Link
                  to={`/day/${day.id}`}
                  className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-border bg-surface/85 px-5 py-2.5 text-xs font-semibold text-ink shadow-sm transition hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent lg:self-end"
                >
                  <span>Open Full {day.label} Page</span>
                  <ArrowUpRight className="size-4" />
                </Link>
              )}
            </div>

            {/* Animated Tour Arc Progress */}
            <div className="relative z-10 mt-6">
              <div className="flex items-center justify-between text-[11px] font-semibold text-muted">
                <span>Journey Progress</span>
                <span className="text-accent">
                  Chapter {day.dayNumber} of 3 ({tourArcPercent}%)
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${tourArcPercent}%` }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className={`h-full rounded-full bg-gradient-to-r ${day.accentGradient}`}
                />
              </div>
            </div>

            {/* Day Stats Strip */}
            <div className="relative z-10 mt-6 grid grid-cols-2 gap-3 border-t border-border pt-6 sm:grid-cols-4">
              <div className="rounded-2xl bg-surface-alt/65 px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Stops</p>
                <p className="mt-0.5 font-display text-xl font-bold text-ink">
                  {stats.stops} Locations
                </p>
              </div>
              <div className="rounded-2xl bg-surface-alt/65 px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Distance</p>
                <p className="mt-0.5 font-display text-xl font-bold text-ink">
                  {formatDistance(stats.km)}
                </p>
              </div>
              <div className="rounded-2xl bg-surface-alt/65 px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Est. Transit</p>
                <p className="mt-0.5 font-display text-xl font-bold text-ink">
                  ~{formatMinutes(stats.minutes)}
                </p>
              </div>
              <div className="rounded-2xl bg-surface-alt/65 px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">Archive</p>
                <p className="mt-0.5 font-display text-xl font-bold text-ink">
                  {photoCount} Photos
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Timeline */}
        <Reveal delay={0.08} className="mt-10">
          <div className="glass-panel rounded-[2rem] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                <Clock className="icon-glow size-5 text-accent" />
                <span>{day.label} Timeline</span>
              </h3>
              <p className="flex items-center gap-2 text-xs font-medium text-muted">
                <Bus className="size-4 text-[#2563EB] dark:text-[#60A5FA]" />
                <span>{day.transportation}</span>
              </p>
            </div>

            <ol className="mt-6 grid gap-4 md:grid-cols-3 lg:grid-cols-4">
              {day.timeline.map((item) => (
                <li
                  key={item.step}
                  className="hover-lift relative rounded-2xl border border-border bg-surface-alt/55 p-4 transition hover:border-accent/35"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex size-8 items-center justify-center rounded-xl bg-gradient-to-br ${day.accentGradient} text-xs font-bold text-white shadow-sm`}
                    >
                      {item.step}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                      {item.time}
                    </span>
                  </div>
                  <p className="mt-3 font-display text-sm font-bold text-ink">{item.event}</p>
                  <p className="mt-1 text-xs text-muted leading-relaxed">{item.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        {/* Destination Cards Grid */}
        <div
          className={`mt-10 grid gap-6 ${
            day.destinations.length === 4 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {day.destinations.map((destination, idx) => (
            <Reveal key={destination.id} delay={idx * 0.08} direction="zoom">
              <DestinationCard destination={destination} />
            </Reveal>
          ))}
        </div>

        {/* Interactive Accordion + Day Reflection Card */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <Reveal delay={0.06} className="lg:col-span-7">
            <Accordion
              defaultOpenId={`${day.id}-activities`}
              items={[
                {
                  id: `${day.id}-activities`,
                  title: `${day.label} Activity Log`,
                  subtitle: `${day.activities.length} documented field activities`,
                  icon: <Sparkles className="size-5 text-[#60A5FA]" />,
                  content: (
                    <ul className="space-y-3">
                      {day.activities.map((activity) => (
                        <li key={activity} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#60A5FA]" />
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  ),
                },
                {
                  id: `${day.id}-outcomes`,
                  title: 'Learning Outcomes & Takeaways',
                  subtitle: 'Key academic and industry objectives met',
                  icon: <Lightbulb className="size-5 text-[#2563EB] dark:text-[#60A5FA]" />,
                  content: (
                    <ul className="space-y-3">
                      {day.learningObjectives.map((obj) => (
                        <li key={obj} className="flex items-start gap-2.5">
                          <Compass className="mt-0.5 size-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  ),
                },
              ]}
            />
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="glass-panel flex h-full flex-col justify-between rounded-3xl p-6">
              <div>
                <h3 className="flex items-center gap-2 font-display text-base font-bold text-ink">
                  <Quote className="icon-glow size-4.5 text-[#60A5FA]" />
                  <span>{day.label} Reflection</span>
                </h3>
                <p className="mt-4 font-handwriting text-2xl leading-snug text-ink sm:text-3xl">
                  “{day.reflectionNote}”
                </p>
              </div>
              <p className="mt-5 rounded-2xl bg-surface-alt/70 p-3.5 text-xs text-muted">
                <strong className="text-ink">Guiding Prompt:</strong> {day.reflectionPrompt}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
