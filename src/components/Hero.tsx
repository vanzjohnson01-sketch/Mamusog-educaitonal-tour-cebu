import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { days, routeStops } from '../data/itinerary';
import { coverPhotos } from '../data/photos';

export default function Hero() {
  const [coverTransition, setCoverTransition] = useState({ previous: 2, current: 2, step: 0 });
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxTargetY = useTransform(scrollY, [0, 900], [0, reduceMotion ? 0 : 70]);
  const backgroundY = useSpring(parallaxTargetY, { stiffness: 55, damping: 22 });
  const dayCount = String(days.length).padStart(2, '0');
  const destinationCount = String(routeStops.length).padStart(2, '0');
  useEffect(() => {
    const timer = window.setInterval(() => {
      setCoverTransition(({ current, step }) => ({
        previous: current,
        current: (current + 1) % coverPhotos.length,
        step: step + 1,
      }));
    }, 800);
    return () => window.clearInterval(timer);
  }, []);

  const entrance = {
    initial: reduceMotion ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0.01 : 1, ease: [0.16, 1, 0.3, 1] as const },
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#10273b] text-white"
    >
      <motion.div style={{ y: backgroundY }} className="absolute inset-0 -z-20 overflow-hidden">
        <img
          key={`previous-${coverTransition.step}`}
          src={coverPhotos[coverTransition.previous].src}
          alt=""
          aria-hidden="true"
          decoding="async"
          className={`absolute inset-0 size-full object-cover object-[center_62%] ${
            coverTransition.step === 0 ? 'opacity-0' : 'cover-fade-out'
          }`}
        />
        <img
          key={`current-${coverTransition.step}`}
          src={coverPhotos[coverTransition.current].src}
          alt={`Edutour cover photo ${coverTransition.current + 1} of ${coverPhotos.length}`}
          fetchPriority="high"
          decoding="async"
          className="cover-fade-in absolute inset-0 size-full object-cover object-[center_62%]"
        />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/40" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/45 via-black/30 to-black/90"
      />

      <motion.div
        {...entrance}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-28 pb-36 text-center md:px-8 md:pt-32"
      >
        <motion.p
          {...entrance}
          className="text-xs font-semibold tracking-[0.32em] text-white/80 uppercase sm:text-sm"
        >
          Field journal · Cebu, Philippines
        </motion.p>
        <motion.h1
          id="hero-title"
          {...entrance}
          transition={{ ...entrance.transition, delay: reduceMotion ? 0 : 0.12 }}
          className="mx-auto mt-7 max-w-[13ch] text-[clamp(3rem,9.5vw,8.5rem)] leading-[0.9] font-semibold tracking-[-0.07em] text-balance uppercase"
        >
          A curious journey <span className="text-sky-200">through Cebu.</span>
        </motion.h1>
        <motion.p
          {...entrance}
          transition={{ ...entrance.transition, delay: reduceMotion ? 0 : 0.24 }}
          className="mx-auto mt-7 max-w-2xl text-sm text-white/85 text-pretty sm:text-base md:text-lg"
        >
          Three days with the people, places, and ideas shaping this city—from technology and hospitality to heritage and
          the night sky.
        </motion.p>
        <motion.div
          {...entrance}
          transition={{ ...entrance.transition, delay: reduceMotion ? 0 : 0.34 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          <a
            href="#overview"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-canvas transition-all duration-500 hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canvas"
          >
            Start Journey
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a
            href="#day-1"
            className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-black/15 px-6 py-3 text-sm font-medium text-white backdrop-blur transition-all duration-500 hover:border-white/80 hover:bg-white/10 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            View Itinerary
          </a>
        </motion.div>
        <motion.div
          {...entrance}
          transition={{ ...entrance.transition, delay: reduceMotion ? 0 : 0.44 }}
          className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-2 text-xs font-medium tracking-wide text-white/80 uppercase"
        >
          <p><span className="mr-2 text-lg font-semibold tracking-normal text-white">{dayCount}</span>Days of discovery</p>
          <p><span className="mr-2 text-lg font-semibold tracking-normal text-white">{destinationCount}</span>Places to explore</p>
          <p><span className="mr-2 text-lg font-semibold tracking-normal text-white">01</span>Journey to remember</p>
        </motion.div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-5 z-20 mx-auto flex max-w-7xl justify-end px-4 md:bottom-7 md:px-8">
        <a
          href="#overview"
          className="inline-flex size-10 shrink-0 items-center justify-center gap-2 rounded-full border border-white/35 bg-black/20 text-white/85 transition-all duration-500 hover:border-white/75 hover:bg-white/10 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto sm:px-4"
        >
          <span className="hidden text-xs font-medium tracking-[0.15em] uppercase sm:inline">Scroll to explore</span>
          <ArrowDown className="size-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
