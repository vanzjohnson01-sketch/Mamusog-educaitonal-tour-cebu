import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center px-4 pt-24">
      <div className="glass-panel max-w-md rounded-[2rem] p-8 text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-accent/12 text-accent">
          <Compass className="size-7" />
        </div>
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-accent">404 · Off Route</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink">Page not found</h1>
        <p className="mt-3 text-sm text-muted">
          This checkpoint doesn’t exist on our Cebu itinerary. Return to the main portfolio to explore all ten stops.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/30 transition hover:brightness-110"
        >
          <ArrowLeft className="size-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </section>
  );
}
