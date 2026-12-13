import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import BackToTop from '../components/BackToTop';
import CertificateShowcase from '../components/CertificateShowcase';
import Contact from '../components/Contact';
import DaySection from '../components/DaySection';
import Gallery from '../components/Gallery';
import Hero from '../components/Hero';
import Overview from '../components/Overview';
import Reveal from '../components/Reveal';
import Reflection from '../components/Reflection';
import SiteNav from '../components/SiteNav';
import VideoGallery from '../components/VideoGallery';
import { days } from '../data/itinerary';

const RouteMap = lazy(() => import('../components/RouteMap'));

function DeferredRouteMap() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '800px 0px' },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div id="route-map" ref={sectionRef}>
      {shouldLoad ? (
        <Suspense
          fallback={
            <div className="grid min-h-[32rem] place-items-center border-t border-ink/10 bg-ink/5 text-sm text-muted">
              Loading the interactive route…
            </div>
          }
        >
          <RouteMap />
        </Suspense>
      ) : (
        <div
          aria-label="Interactive route map will load when you reach this section"
          className="min-h-[32rem] border-t border-ink/10 bg-ink/5"
        />
      )}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-canvas"
      >
        Skip to content
      </a>
      <SiteNav />
      <main id="main">
        <Hero />
        <Overview />
        {days.map((day) => (
          <DaySection key={day.id} day={day} />
        ))}
        <DeferredRouteMap />
        <Gallery />
        <VideoGallery />
        <Contact />
        <Reflection />
        <CertificateShowcase />
      </main>
      <footer className="border-t border-ink/10">
        <Reveal>
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-8">
            <p>© {new Date().getFullYear()} Three-Day Educational Tour</p>
            <a href="#home" className="animated-underline hover:text-ink focus-visible:outline-2 focus-visible:outline-accent">
              Back to top
            </a>
          </div>
        </Reveal>
      </footer>
      <BackToTop />
    </>
  );
}
