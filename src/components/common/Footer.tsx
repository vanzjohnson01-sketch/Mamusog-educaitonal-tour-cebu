import { Link } from 'react-router-dom';
import { Compass, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../../constants/contact';
import { days, routeStops } from '../../constants/itinerary';
import { routeTotals } from '../../services/routeService';
import { formatDistance } from '../../utils/formatters';
import Reveal from './Reveal';

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-border bg-surface/50 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] via-[#3B82F6] to-[#60A5FA] text-white shadow-lg shadow-[#2563EB]/30">
                  <Compass className="size-5" />
                </span>
                <div>
                  <p className="font-display text-lg font-bold text-ink">Fieldnotes · Cebu</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted">
                    Educational Tour Portfolio
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-md text-sm text-muted leading-relaxed">
                A digital travel journal and interactive portfolio capturing three days of technology,
                hospitality, heritage, and astronomy across {routeStops.length} Cebu destinations ({formatDistance(routeTotals.km)} mapped).
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-ink">
                Day Stories
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {days.map((day) => (
                  <li key={day.id}>
                    <Link
                      to={`/day/${day.id}`}
                      className="animated-underline text-muted transition hover:text-accent"
                    >
                      {day.label} — {day.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-ink">
                Delegate Contact
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                <li className="flex items-center gap-2.5">
                  <MapPin className="size-4 shrink-0 text-accent" />
                  <span>{CONTACT_INFO.location}</span>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="inline-flex items-center gap-2.5 transition hover:text-accent"
                  >
                    <Mail className="size-4 shrink-0 text-accent" />
                    <span className="break-all">{CONTACT_INFO.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center gap-2.5 transition hover:text-accent"
                  >
                    <Phone className="size-4 shrink-0 text-accent" />
                    <span>{CONTACT_INFO.phoneDisplay}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row">
            <p>
              © {new Date().getFullYear()} {CONTACT_INFO.name}. Three-Day Educational Tour of Cebu.
            </p>
            <p className="flex items-center gap-2">
              Crafted with React, Tailwind CSS, Framer Motion, GSAP &amp; Leaflet
            </p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
