import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Play } from 'lucide-react';
import { coverPhotos } from '../../constants/photos';
import { tourVideos } from '../../constants/videos';
import { useTourContext } from '../../context/TourContext';
import { scrollToTarget } from '../../hooks/useSmoothScroll';
import MagneticButton from '../common/MagneticButton';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const { hasEntered } = useTourContext();
  const [photoIdx, setPhotoIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.16]);
  const mediaOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.35]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  useEffect(() => {
    if (hasEntered && videoRef.current) {
      videoRef.current.play().catch(() => {
        // Fallback to cover photos if autoplay is blocked
      });
    }
  }, [hasEntered]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPhotoIdx((prev) => (prev + 1) % coverPhotos.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const lineVariants = {
    hidden: (custom: number) => ({
      y: '115%',
      rotateZ: custom === 0 ? 2.2 : custom === 1 ? -1.4 : 1.2,
      opacity: 0,
    }),
    visible: (custom: number) => ({
      y: '0%',
      rotateZ: 0,
      opacity: 1,
      transition: {
        duration: reduceMotion ? 0.01 : 0.95,
        delay: reduceMotion ? 0 : 0.14 + custom * 0.16,
        ease: [0.19, 1, 0.22, 1] as const,
      },
    }),
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Lizandro Mamusog — Exploring Immersive Cebu"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#050811] px-4 pt-20 pb-14 text-center text-[#F8FAFC]"
    >
      {/* Full-Bleed Dark Moody Cinema Backdrop */}
      <motion.div
        style={reduceMotion ? undefined : { scale: mediaScale, opacity: mediaOpacity }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Subtle crossfading still fallback behind video */}
        {coverPhotos.map((photo, idx) => (
          <img
            key={photo.src}
            src={photo.src}
            alt=""
            loading={idx === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-cover brightness-[0.34] contrast-[1.18] saturate-[0.65] transition-opacity duration-[1800ms] ${
              idx === photoIdx ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        {/* Looping darkened field video reel */}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster={tourVideos[0]?.poster}
          className="absolute inset-0 h-full w-full object-cover opacity-55 mix-blend-lighten brightness-[0.42] contrast-[1.2] saturate-[0.7]"
        >
          <source src={tourVideos[0]?.src} type="video/mp4" />
        </video>

        {/* Dramatic low-key rim-lit Ocean Blue vignette & soft bloom */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.22)_0%,rgba(5,8,17,0.82)_62%,rgba(4,6,14,0.98)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_42%,rgba(96,165,250,0.14),transparent_70%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050811]/75 via-transparent to-[#050811]" />
      </motion.div>

      {/* Center Theatrical Poster Typography */}
      <motion.div
        style={reduceMotion ? undefined : { y: textY }}
        className="relative z-10 mx-auto flex max-w-5xl flex-col items-center"
      >
        {/* Wide-tracked Name Eyebrow */}
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12, letterSpacing: '0.52em' }}
          animate={
            hasEntered
              ? { opacity: 0.85, y: 0, letterSpacing: '0.38em' }
              : { opacity: 0, y: 12, letterSpacing: '0.52em' }
          }
          transition={{ duration: 0.85, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 text-[11px] font-medium text-[#93C5FD]/90 uppercase sm:text-xs"
        >
          LIZANDRO MAMUSOG
        </motion.p>

        {/* Giant 3-Line Stacked Condensed Headline */}
        <h1 className="font-cinema flex flex-col items-center leading-[0.88] tracking-[0.015em] uppercase select-none">
          <span className="overflow-hidden px-2">
            <motion.span
              custom={0}
              variants={lineVariants}
              initial="hidden"
              animate={hasEntered ? 'visible' : 'hidden'}
              className="block text-[clamp(3.75rem,12vw,9.2rem)] text-[#F8FAFC] drop-shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
            >
              EXPLORING
            </motion.span>
          </span>

          <span className="overflow-hidden px-2">
            <motion.span
              custom={1}
              variants={lineVariants}
              initial="hidden"
              animate={hasEntered ? 'visible' : 'hidden'}
              className="block bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#60A5FA] bg-clip-text text-[clamp(3.75rem,12vw,9.2rem)] text-transparent drop-shadow-[0_12px_40px_rgba(37,99,235,0.55)]"
            >
              IMMERSIVE
            </motion.span>
          </span>

          <span className="overflow-hidden px-2">
            <motion.span
              custom={2}
              variants={lineVariants}
              initial="hidden"
              animate={hasEntered ? 'visible' : 'hidden'}
              className="block text-[clamp(3.75rem,12vw,9.2rem)] text-[#F8FAFC] drop-shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
            >
              CEBU
            </motion.span>
          </span>
        </h1>

        {/* Bottom Metadata Row with Ocean Blue Dots */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.75, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-medium tracking-[0.14em] text-[#94A3B8] sm:text-sm"
        >
          <span>Educational Tour</span>
          <span className="size-1.5 rounded-full bg-[#2563EB] shadow-[0_0_10px_rgba(37,99,235,0.85)]" aria-hidden="true" />
          <span>10 Destinations</span>
          <span className="size-1.5 rounded-full bg-[#60A5FA] shadow-[0_0_10px_rgba(96,165,250,0.85)]" aria-hidden="true" />
          <span>Nov 25–27, 2026</span>
        </motion.div>

        {/* Subtle Cinema Action Buttons */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.75, delay: 0.82, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          <MagneticButton
            size="md"
            variant="primary"
            onClick={() => scrollToTarget('#overview')}
            className="!bg-gradient-to-r !from-[#2563EB] !via-[#3B82F6] !to-[#60A5FA] !text-[#F8FAFC] !shadow-[0_0_34px_rgba(37,99,235,0.48),inset_0_1px_0_rgba(255,255,255,0.28)] hover:!shadow-[0_0_46px_rgba(96,165,250,0.6)]"
          >
            <Play className="size-3.5 fill-current" />
            <span>Start Journey</span>
          </MagneticButton>
          <MagneticButton
            size="md"
            variant="glass"
            onClick={() => scrollToTarget('#day-1')}
            className="!border-[#60A5FA]/30 !bg-[#0B1222]/70 !text-[#F8FAFC] !shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] hover:!border-[#60A5FA]/75 hover:!bg-[#111B30]/85 hover:!shadow-[0_0_28px_rgba(37,99,235,0.28)]"
          >
            <span>View Itinerary</span>
            <ArrowDownRight className="size-4" />
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Bottom Scroll Cue */}
      <motion.button
        type="button"
        onClick={() => scrollToTarget('#overview')}
        initial={{ opacity: 0 }}
        animate={hasEntered ? { opacity: 0.65 } : { opacity: 0 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        aria-label="Scroll to overview"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-2 text-[10px] font-semibold tracking-[0.28em] text-[#94A3B8] uppercase transition hover:text-[#60A5FA]"
      >
        <span>Scroll</span>
        <span className="h-7 w-px bg-gradient-to-b from-[#60A5FA] via-[#2563EB] to-transparent" />
      </motion.button>
    </section>
  );
}
