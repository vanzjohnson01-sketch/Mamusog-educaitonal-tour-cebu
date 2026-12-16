import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, Compass, Film, Images, MapPin } from 'lucide-react';
import { days, galleryImages, routeStops } from '../../constants/itinerary';
import { tourVideos } from '../../constants/videos';
import { getDayRouteStats, routeTotals } from '../../services/routeService';
import { formatDistance } from '../../utils/formatters';
import AnimatedCounter from '../common/AnimatedCounter';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

export default function OverviewSection() {
  const stats = [
    { icon: Calendar, value: days.length, suffix: '', label: 'Curated Days', detail: 'Nov 25–27, 2026' },
    { icon: MapPin, value: routeStops.length, suffix: '', label: 'Destinations', detail: 'Tech, Heritage & Sky' },
    { icon: Compass, value: Math.round(routeTotals.km), suffix: ' km', label: 'Route Distance', detail: 'Across Metro Cebu' },
    { icon: Images, value: galleryImages.length, suffix: '+', label: 'Photographs', detail: 'High-res archive' },
    { icon: Film, value: tourVideos.length, suffix: '', label: 'Field Reels', detail: 'Video highlights' },
  ];

  return (
    <section id="overview" aria-labelledby="overview-title" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="overview"
            eyebrow="Tour Overview"
            title="A keynote view of the"
            highlight="three-day expedition."
            description="Every stop connected classroom concepts with real teams, living history, and scientific curiosity across Lapu-Lapu, Cebu City, Mandaue, and Minglanilla."
          />
        </Reveal>

        {/* Animated Counters Strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Reveal key={stat.label} delay={idx * 0.06} direction="zoom">
                <div className="glass-panel hover-lift flex h-full flex-col justify-between rounded-3xl p-5">
                  <span className="flex size-10 items-center justify-center rounded-2xl bg-accent/12 text-accent">
                    <Icon className="size-5" />
                  </span>
                  <div className="mt-5">
                    <p className="font-display text-3xl font-extrabold text-ink">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-1 text-sm font-semibold text-ink">{stat.label}</p>
                    <p className="text-xs text-muted">{stat.detail}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* 3-Day Chapter Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {days.map((day, idx) => {
            const dayStats = getDayRouteStats(day.id);
            return (
              <Reveal key={day.id} delay={idx * 0.08}>
                <div className="glass-panel hover-lift group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] p-6 sm:p-7">
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-gradient-to-br ${day.accentGradient} opacity-15 blur-2xl transition-opacity duration-500 group-hover:opacity-25`}
                  />

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-full bg-gradient-to-r ${day.accentGradient} px-3.5 py-1 text-xs font-bold text-white shadow-sm`}
                      >
                        {day.label}
                      </span>
                      <span className="text-xs font-medium text-muted">{day.date}</span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold text-ink">
                      {day.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">{day.summary}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {day.destinations.map((dest) => (
                        <span
                          key={dest.id}
                          className="rounded-full border border-border bg-surface-alt/70 px-3 py-1 text-xs font-medium text-ink"
                        >
                          {dest.shortName}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-border pt-4 text-xs">
                    <span className="font-medium text-muted">
                      {dayStats.stops} stops · {formatDistance(dayStats.km)}
                    </span>
                    <div className="flex items-center gap-3">
                      <a
                        href={`#${day.id}`}
                        className="font-semibold text-muted transition hover:text-ink"
                      >
                        Jump
                      </a>
                      <Link
                        to={`/day/${day.id}`}
                        className="inline-flex items-center gap-1 font-semibold text-accent transition hover:underline"
                      >
                        Full Story
                        <ArrowUpRight className="size-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
