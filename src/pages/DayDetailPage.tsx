import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import DayStorySection from '../components/itinerary/DayStorySection';
import RouteMapSection from '../components/map/RouteMapSection';
import { days } from '../constants/itinerary';
import NotFoundPage from './NotFoundPage';

export default function DayDetailPage() {
  const { dayId } = useParams<{ dayId: string }>();
  const dayIndex = days.findIndex((d) => d.id === dayId);
  const day = days[dayIndex];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [dayId]);

  if (!day) {
    return <NotFoundPage />;
  }

  const prevDay = dayIndex > 0 ? days[dayIndex - 1] : null;
  const nextDay = dayIndex < days.length - 1 ? days[dayIndex + 1] : null;

  return (
    <div className="pt-24">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-ink transition hover:border-accent/40 hover:text-accent"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to Full Portfolio</span>
        </Link>

        <div className="flex items-center gap-2">
          {days.map((d) => (
            <Link
              key={d.id}
              to={`/day/${d.id}`}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                d.id === day.id
                  ? 'bg-gradient-to-r from-[#2563EB] to-[#60A5FA] text-white shadow-md shadow-[#2563EB]/25'
                  : 'glass-pill text-muted hover:text-ink'
              }`}
            >
              {d.label}
            </Link>
          ))}
        </div>
      </div>

      <DayStorySection day={day} standalone />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 pb-8 sm:px-6 lg:px-8">
        {prevDay ? (
          <Link
            to={`/day/${prevDay.id}`}
            className="glass-panel inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold text-ink transition hover:-translate-y-0.5 hover:text-accent"
          >
            <ArrowLeft className="size-4" />
            <span>
              {prevDay.label}: {prevDay.title}
            </span>
          </Link>
        ) : (
          <span />
        )}

        {nextDay && (
          <Link
            to={`/day/${nextDay.id}`}
            className="glass-panel inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold text-ink transition hover:-translate-y-0.5 hover:text-accent"
          >
            <span>
              {nextDay.label}: {nextDay.title}
            </span>
            <ArrowRight className="size-4" />
          </Link>
        )}
      </div>

      <RouteMapSection />
    </div>
  );
}
