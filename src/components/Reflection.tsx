import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Sparkles } from 'lucide-react';
import { educationalTourReflection } from '../data/itinerary';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Reflection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="reflection"
      aria-labelledby="reflection-title"
      className="relative isolate overflow-hidden border-t border-ink/10 bg-gradient-to-br from-sky-100/70 via-canvas to-indigo-100/50"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-20 size-72 rounded-full bg-sky-300/20 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 bottom-8 size-80 rounded-full bg-indigo-300/15 blur-3xl" />
      <motion.div
        aria-hidden="true"
        animate={reduceMotion ? undefined : { y: [0, -10, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-[12%] top-24 hidden text-accent/30 md:block"
      >
        <Sparkles className="size-8" strokeWidth={1.4} />
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
        <Reveal>
          <SectionHeading
            id="reflection"
            eyebrow="A personal reflection · Cebu"
            title="What I Learned From This Educational Tour"
            description="Visiting new places and learning alongside my classmates gave me lessons I’ll carry with me."
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-10 md:mt-12">
          <motion.article
            whileHover={reduceMotion ? undefined : { y: -4 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-ink/10 bg-canvas/75 p-6 shadow-xl shadow-sky-950/10 backdrop-blur-2xl md:p-10 lg:p-12"
          >
            <div aria-hidden="true" className="pointer-events-none absolute right-8 top-8 text-accent/10 md:right-12 md:top-10">
              <BookOpen className="size-20 md:size-28" strokeWidth={1} />
            </div>
            <div className="relative">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.16em] text-accent uppercase">
                <span className="grid size-10 place-items-center rounded-full bg-accent/10">
                  <BookOpen className="size-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span>Lessons from the journey</span>
              </div>

              <blockquote className="mt-7 border-l-2 border-accent/40 pl-5 md:pl-8">
                <p className="max-w-4xl text-lg leading-relaxed text-pretty md:text-2xl md:leading-relaxed">
                  {educationalTourReflection}
                </p>
              </blockquote>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-5 text-sm text-muted">
                <span>One journey, many lessons.</span>
                <span className="font-medium">Cebu Educational Tour · 2026</span>
              </div>
            </div>
          </motion.article>
        </Reveal>
      </div>
    </section>
  );
}
