import { motion, useReducedMotion } from 'framer-motion';
import { Award, BookMarked, CheckCircle2, Expand, Feather, Sparkles, Star } from 'lucide-react';
import { CONTACT_INFO } from '../../constants/contact';
import { educationalTourReflection, journalHighlights } from '../../constants/itinerary';
import { certificateAsset } from '../../constants/photos';
import { useTourContext } from '../../context/TourContext';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

export default function ReflectionSection() {
  const reduceMotion = useReducedMotion();
  const { openLightbox } = useTourContext();

  return (
    <section
      id="reflection"
      aria-labelledby="reflection-title"
      className="relative border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="reflection"
            eyebrow="Digital Travel Journal"
            title="Reflections, lessons &"
            highlight="personal growth."
            description="Written after returning from Cebu — capturing what stood out when textbooks gave way to real workplaces, real teams, and shared curiosity."
          />
        </Reveal>

        {/* Modern Journal Notebook Card */}
        <Reveal delay={0.08} className="mt-10">
          <div className="journal-paper relative overflow-hidden rounded-[2.25rem] border border-border p-6 shadow-xl sm:p-10 lg:p-12">
            {/* Decorative margin line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-10 hidden w-px bg-[#60A5FA]/28 md:block"
            />

            <div className="relative md:pl-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-accent/12 px-3.5 py-1 text-xs font-semibold text-accent">
                  <Feather className="size-3.5" />
                  <span>Journal Entry · November 27, 2026</span>
                </span>
                <span className="font-handwriting text-xl text-muted">Cebu, Philippines</span>
              </div>

              {/* Animated Handwriting Lead Quote */}
              <motion.p
                initial={reduceMotion ? false : { opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
                whileInView={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 font-handwriting text-3xl font-semibold leading-snug text-accent sm:text-4xl"
              >
                “Seeing people at work turned classroom concepts into something real, human, and unforgettable.”
              </motion.p>

              {/* Main Authentic Reflection Essay */}
              <p className="mt-6 max-w-4xl text-base leading-[2rem] text-ink/90 sm:text-lg">
                {educationalTourReflection}
              </p>

              {/* Signature with animated stroke underline */}
              <div className="mt-8 flex flex-col items-start">
                <span className="font-handwriting text-3xl font-bold text-ink">
                  — {CONTACT_INFO.name}
                </span>
                <svg
                  viewBox="0 0 220 18"
                  className="mt-1 h-4 w-48 text-accent"
                  fill="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M4 12 C 48 3, 128 16, 214 6"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={reduceMotion ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Memorable Moments, Achievements & Lessons Learned */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <Reveal delay={0.06}>
            <div className="glass-panel h-full rounded-3xl p-6">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                <Star className="size-5 text-[#60A5FA]" />
                <span>Memorable Moments</span>
              </h3>
              <ul className="mt-5 space-y-4">
                {journalHighlights.memorableMoments.map((item) => (
                  <li key={item.title} className="rounded-2xl bg-surface-alt/60 p-3.5">
                    <p className="font-display text-sm font-bold text-ink">{item.title}</p>
                    <p className="mt-1 text-xs text-muted leading-relaxed">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="glass-panel h-full rounded-3xl p-6">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                <Award className="size-5 text-[#2563EB] dark:text-[#60A5FA]" />
                <span>Tour Achievements</span>
              </h3>
              <ul className="mt-5 space-y-3.5 text-sm text-muted">
                {journalHighlights.achievements.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#60A5FA]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="glass-panel h-full rounded-3xl p-6">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                <BookMarked className="size-5 text-[#60A5FA]" />
                <span>Lessons Learned</span>
              </h3>
              <ul className="mt-5 space-y-3.5 text-sm text-muted">
                {journalHighlights.lessonsLearned.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Sparkles className="mt-0.5 size-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Certificate Showcase */}
        <Reveal delay={0.1} className="mt-12">
          <div className="glass-panel overflow-hidden rounded-[2.25rem] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                  Official Credential · November 25–27, 2026
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
                  Certificate of Completion
                </h3>
                <p className="mt-1 text-sm text-muted">
                  Awarded to {CONTACT_INFO.name} for completing the Three-Day Educational Tour of Cebu.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openLightbox([certificateAsset], 0)}
                className="inline-flex cursor-pointer items-center gap-2 self-start rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-ink transition hover:border-accent/40 hover:text-accent sm:self-end"
              >
                <Expand className="size-3.5" />
                <span>Inspect Full Size</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => openLightbox([certificateAsset], 0)}
              aria-label="Open certificate at full size"
              className="group mt-6 block w-full cursor-zoom-in overflow-hidden rounded-3xl border border-border bg-white p-2 shadow-lg transition duration-500 hover:-translate-y-1 hover:shadow-2xl sm:p-4"
            >
              <img
                src={certificateAsset.src}
                alt={certificateAsset.alt}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full rounded-2xl object-contain transition-transform duration-700 group-hover:scale-[1.01]"
              />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
