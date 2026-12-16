import { lazy, Suspense } from 'react';
import { useInView } from 'react-intersection-observer';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

const InteractiveRouteMap = lazy(() => import('./InteractiveRouteMap'));

function MapSkeleton() {
  return (
    <div className="space-y-6" aria-label="Loading interactive route map">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="glass-panel relative h-24 overflow-hidden rounded-2xl">
            <div className="animate-shimmer h-full w-full bg-gradient-to-r from-transparent via-white/30 to-transparent dark:via-white/8" />
          </div>
        ))}
      </div>
      <div className="glass-panel relative h-[520px] overflow-hidden rounded-[2rem]">
        <div className="animate-shimmer h-full w-full bg-gradient-to-r from-transparent via-white/25 to-transparent dark:via-white/8" />
      </div>
    </div>
  );
}

export default function RouteMapSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    rootMargin: '500px 0px',
  });

  return (
    <section
      id="route-map"
      ref={ref}
      aria-labelledby="route-map-title"
      className="relative border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="blur">
          <SectionHeading
            id="route-map"
            eyebrow="Live Interactive Route"
            title="Follow the bus across"
            highlight="all ten Cebu checkpoints."
            description="Animate the tour bus along our glowing GPS route with smooth camera tracking, Day 1–3 progress bars, and instant checkpoint navigation."
          />
        </Reveal>

        <div className="mt-10">
          {inView ? (
            <Suspense fallback={<MapSkeleton />}>
              <InteractiveRouteMap />
            </Suspense>
          ) : (
            <MapSkeleton />
          )}
        </div>
      </div>
    </section>
  );
}
