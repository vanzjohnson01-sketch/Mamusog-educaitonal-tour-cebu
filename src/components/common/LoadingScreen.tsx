import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { coverPhotos } from '../../constants/photos';
import { useTourContext } from '../../context/TourContext';
import { setLenisPaused } from '../../hooks/useSmoothScroll';

const SLIDE_INTERVAL_MS = 800; // 0.8s per photo motion slide
const INTRO_DURATION_MS = 2200; // Choreographed pre-LM intro animation duration

export default function LoadingScreen() {
  const reduceMotion = useReducedMotion();
  const { hasEntered, enterSite } = useTourContext();

  const [photoIdx, setPhotoIdx] = useState(0);
  const [introProgress, setIntroProgress] = useState(reduceMotion ? 100 : 0);
  const [isReady, setIsReady] = useState(Boolean(reduceMotion));
  const [isExiting, setIsExiting] = useState(false);

  // Pause smooth scrolling while loading screen is open
  useEffect(() => {
    setLenisPaused(!hasEntered);
    return () => setLenisPaused(false);
  }, [hasEntered]);

  // Preload all cover photos immediately so the 0.8s motion slide never flickers
  useEffect(() => {
    coverPhotos.forEach((photo) => {
      const img = new Image();
      img.src = photo.src;
    });
  }, []);

  // Motion slide every 0.8 seconds through all educ-tour cover photos
  useEffect(() => {
    if (hasEntered || coverPhotos.length <= 1) return;
    const timer = window.setInterval(() => {
      setPhotoIdx((prev) => (prev + 1) % coverPhotos.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [hasEntered]);

  // Smooth choreographed intro animation before LM unlocks
  useEffect(() => {
    if (hasEntered) return;
    if (reduceMotion) {
      setIntroProgress(100);
      setIsReady(true);
      return;
    }

    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / INTRO_DURATION_MS);
      // Ease-out cubic progression
      const eased = 1 - Math.pow(1 - ratio, 3);
      setIntroProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setIsReady(true);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hasEntered, reduceMotion]);

  const handleEnter = useCallback(() => {
    if (!isReady || isExiting) return;
    setIsExiting(true);
    window.setTimeout(
      () => {
        enterSite();
      },
      reduceMotion ? 50 : 280,
    );
  }, [enterSite, isExiting, isReady, reduceMotion]);

  // Keyboard support once LM is ready
  useEffect(() => {
    if (hasEntered || !isReady) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleEnter();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hasEntered, isReady, handleEnter]);

  const activePhoto = coverPhotos[photoIdx] ?? coverPhotos[0];

  return (
    <AnimatePresence>
      {!hasEntered && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Enter Lizandro Mamusog Cebu Educational Tour Portfolio"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.05,
            filter: 'blur(12px)',
            transition: { duration: reduceMotion ? 0.1 : 0.72, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-[#050811] px-4 py-6 text-[#F8FAFC] select-none sm:px-6"
        >
          {/* Full-bleed blurred Ocean Blue motion backdrop synced to active cover photo */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <AnimatePresence mode="sync">
              {activePhoto && (
                <motion.img
                  key={`bg-${activePhoto.src}`}
                  src={activePhoto.src}
                  alt=""
                  initial={reduceMotion ? false : { opacity: 0, scale: 1.14, x: '4%' }}
                  animate={{ opacity: 0.24, scale: 1.08, x: '0%' }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 1.04, x: '-4%' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover object-top blur-xl saturate-75"
                />
              )}
            </AnimatePresence>

            {/* Deep dark obsidian & Ocean Blue radial vignette layers */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.28)_0%,rgba(8,14,32,0.86)_55%,rgba(4,6,14,0.98)_100%)]" />

            {/* Breathing Ocean Blue ambient bloom orbs */}
            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : { scale: [1, 1.16, 1], opacity: [0.26, 0.44, 0.26], x: [0, 24, 0] }
              }
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-24 -left-20 h-96 w-96 rounded-full bg-[#2563EB]/28 blur-[125px]"
            />
            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : { scale: [1.08, 0.94, 1.08], opacity: [0.2, 0.36, 0.2], x: [0, -24, 0] }
              }
              transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-[#60A5FA]/24 blur-[135px]"
            />

            {/* Subtle architectural Ocean Blue grid */}
            <div
              className="absolute inset-0 opacity-[0.065]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #60A5FA 1px, transparent 1px), linear-gradient(to bottom, #60A5FA 1px, transparent 1px)',
                backgroundSize: '48px 48px',
              }}
            />
          </div>

          {/* Center Choreographed Stage */}
          <div className="relative z-10 flex w-full max-w-4xl flex-col items-center justify-center gap-7 md:flex-row md:gap-12 lg:gap-16">
            {/* LEFT / TOP: Editorial Portrait Motion-Slide Showcase (0.8s interval) */}
            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 28, scale: 0.9, clipPath: 'inset(14% 0% 14% 0% round 28px)' }
              }
              animate={{
                opacity: 1,
                y: 0,
                scale: isExiting ? 0.94 : 1,
                clipPath: 'inset(0% 0% 0% 0% round 28px)',
              }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-center"
            >
              {/* Outer luminous Ocean Blue frame halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#60A5FA]/35 via-[#2563EB]/25 to-[#0B1222]/50 blur-xl"
              />

              {/* Portrait Motion Frame */}
              <div className="relative h-64 w-48 overflow-hidden rounded-[1.75rem] border border-[#60A5FA]/35 bg-[#0B1222] shadow-[0_24px_60px_-12px_rgba(0,0,0,0.75),0_0_40px_rgba(37,99,235,0.28)] sm:h-80 sm:w-56 md:h-[22rem] md:w-64">
                {/* Corner viewfinder ticks */}
                <span className="pointer-events-none absolute top-3 left-3 z-20 h-3.5 w-3.5 border-t-2 border-l-2 border-[#60A5FA]/90" />
                <span className="pointer-events-none absolute top-3 right-3 z-20 h-3.5 w-3.5 border-t-2 border-r-2 border-[#60A5FA]/90" />
                <span className="pointer-events-none absolute bottom-10 left-3 z-20 h-3.5 w-3.5 border-b-2 border-l-2 border-[#60A5FA]/90" />
                <span className="pointer-events-none absolute right-3 bottom-10 z-20 h-3.5 w-3.5 border-r-2 border-b-2 border-[#60A5FA]/90" />

                {/* 0.8s Motion Slide Photos */}
                <AnimatePresence mode="popLayout" initial={false}>
                  {activePhoto && (
                    <motion.div
                      key={activePhoto.src}
                      initial={
                        reduceMotion
                          ? { opacity: 0 }
                          : { x: '34%', opacity: 0.25, scale: 1.09, filter: 'brightness(1.15)' }
                      }
                      animate={{
                        x: '0%',
                        opacity: 1,
                        scale: 1.0,
                        filter: 'brightness(1)',
                      }}
                      exit={
                        reduceMotion
                          ? { opacity: 0 }
                          : { x: '-34%', opacity: 0, scale: 0.96, filter: 'brightness(0.75)' }
                      }
                      transition={{
                        duration: reduceMotion ? 0.15 : 0.46,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="absolute inset-0 h-full w-full"
                    >
                      <img
                        src={activePhoto.src}
                        alt={`Lizandro Mamusog Cebu Educational Tour cover photo ${photoIdx + 1}`}
                        className="h-full w-full object-cover object-top"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Subtle dark Ocean Blue vignette for HUD legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#050811]/92 via-transparent to-[#050811]/35"
                />

                {/* Top live reel badge */}
                <div className="absolute top-3.5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-[#60A5FA]/35 bg-[#0B1222]/75 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.2em] text-[#60A5FA] uppercase backdrop-blur-md">
                  <span className="size-1.5 animate-pulse rounded-full bg-[#60A5FA]" />
                  <span>REEL · 0{photoIdx + 1}/0{coverPhotos.length}</span>
                </div>

                {/* Bottom slide indicators + 0.8s progress bar */}
                <div className="absolute right-3 bottom-3 left-3 z-20 flex flex-col gap-2">
                  <div className="flex items-center justify-between text-[10px] font-medium tracking-[0.18em] text-[#F8FAFC]/90 uppercase">
                    <span>L. MAMUSOG</span>
                    <span className="text-[#60A5FA]">CEBU ’26</span>
                  </div>

                  {/* Segmented 0.8s slide bar */}
                  <div className="grid grid-cols-5 gap-1">
                    {coverPhotos.map((photo, idx) => (
                      <div
                        key={photo.src}
                        className="h-1 overflow-hidden rounded-full bg-[#F8FAFC]/20"
                      >
                        {idx === photoIdx ? (
                          <motion.div
                            key={`bar-${photoIdx}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: SLIDE_INTERVAL_MS / 1000,
                              ease: 'linear',
                            }}
                            className="h-full origin-left rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA]"
                          />
                        ) : (
                          <div
                            className={`h-full rounded-full transition-colors duration-200 ${
                              idx < photoIdx ? 'bg-[#2563EB]' : 'bg-transparent'
                            }`}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* RIGHT / BOTTOM: Choreographed Pre-LM Animation & Interactive [>LM] Trigger */}
            <div className="flex flex-col items-center text-center md:items-start md:text-left">
              {/* Top Eyebrow Reveal */}
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#60A5FA]/30 bg-[#0B1222]/75 px-3.5 py-1 text-[10px] font-semibold tracking-[0.26em] text-[#60A5FA] uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md"
              >
                <Sparkles className="size-3" />
                <span>Educational Tour Portfolio</span>
              </motion.div>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 0.9, y: 0 }}
                transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="mb-5 text-xs font-medium tracking-[0.28em] text-[#94A3B8] uppercase sm:text-sm"
              >
                Lizandro V. Mamusog · Cebu
              </motion.p>

              {/* Interactive [>LM] Monogram Button with Pre-LM Orbital & Stroke Animation */}
              <div className="relative flex items-center justify-center">
                {/* Pulsing Ocean Blue unlock rings once ready */}
                {isReady && !reduceMotion && (
                  <>
                    <motion.span
                      aria-hidden="true"
                      initial={{ scale: 0.85, opacity: 0.75 }}
                      animate={{ scale: 1.32, opacity: 0 }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                      className="pointer-events-none absolute inset-0 rounded-[2rem] border-2 border-[#60A5FA]/75"
                    />
                    <motion.span
                      aria-hidden="true"
                      initial={{ scale: 0.92, opacity: 0.5 }}
                      animate={{ scale: 1.18, opacity: 0 }}
                      transition={{
                        duration: 1.8,
                        delay: 0.55,
                        repeat: Infinity,
                        ease: 'easeOut',
                      }}
                      className="pointer-events-none absolute inset-0 rounded-[2rem] border border-[#2563EB]/85"
                    />
                  </>
                )}

                {/* Unlock burst flash */}
                <AnimatePresence>
                  {isReady && !reduceMotion && (
                    <motion.span
                      aria-hidden="true"
                      initial={{ scale: 0.6, opacity: 0.85 }}
                      animate={{ scale: 1.65, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute inset-0 rounded-[2rem] bg-[#60A5FA]/35 blur-md"
                    />
                  )}
                </AnimatePresence>

                <motion.button
                  type="button"
                  onClick={handleEnter}
                  disabled={!isReady}
                  aria-label={isReady ? 'Press LM to enter portfolio' : 'Loading portfolio animation'}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.86, y: 14 }}
                  animate={{
                    opacity: 1,
                    scale: isExiting ? 1.1 : isReady ? [1, 1.025, 1] : 1,
                    y: 0,
                  }}
                  transition={
                    isReady && !isExiting && !reduceMotion
                      ? {
                          scale: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' },
                          opacity: { duration: 0.4 },
                        }
                      : { duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }
                  }
                  whileHover={isReady && !reduceMotion ? { scale: 1.06 } : undefined}
                  whileTap={isReady && !reduceMotion ? { scale: 0.94 } : undefined}
                  className={`group relative overflow-hidden rounded-[2rem] border px-7 py-5 backdrop-blur-md transition-all duration-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA] sm:px-9 sm:py-6 ${
                    isReady
                      ? 'cursor-pointer border-[#60A5FA]/75 bg-gradient-to-br from-[#0F1B3D]/90 via-[#0B1222]/95 to-[#172554]/85 shadow-[0_0_44px_rgba(37,99,235,0.45),inset_0_1px_0_rgba(147,197,253,0.35)] hover:border-[#60A5FA] hover:shadow-[0_0_60px_rgba(96,165,250,0.58)]'
                      : 'cursor-wait border-[#60A5FA]/25 bg-[#0B1222]/80 shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
                  }`}
                >
                  {/* Sweeping light shimmer across LM badge once ready */}
                  {isReady && !reduceMotion && (
                    <motion.span
                      aria-hidden="true"
                      initial={{ x: '-140%' }}
                      animate={{ x: '240%' }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        repeatDelay: 1.4,
                        ease: 'easeInOut',
                      }}
                      className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-20 bg-gradient-to-r from-transparent via-[#60A5FA]/25 to-transparent"
                    />
                  )}

                  {/* Bracketed Monogram Logo [>LM] */}
                  <svg
                    viewBox="0 0 180 96"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="relative z-10 h-16 w-auto text-[#F8FAFC] sm:h-20"
                    aria-hidden="true"
                  >
                    {/* Left bracket */}
                    <motion.path
                      d="M26 12H10V84H26"
                      stroke="#60A5FA"
                      strokeWidth="7.5"
                      strokeLinecap="square"
                      initial={reduceMotion ? false : { pathLength: 0, opacity: 0.4 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    />
                    {/* Right bracket */}
                    <motion.path
                      d="M154 12H170V84H154"
                      stroke="#60A5FA"
                      strokeWidth="7.5"
                      strokeLinecap="square"
                      initial={reduceMotion ? false : { pathLength: 0, opacity: 0.4 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    />
                    {/* Chevron prompt > */}
                    <motion.path
                      d="M32 30L50 48L32 66"
                      stroke="#2563EB"
                      strokeWidth="7.5"
                      strokeLinecap="square"
                      strokeLinejoin="miter"
                      initial={reduceMotion ? false : { pathLength: 0, x: -10, opacity: 0 }}
                      animate={{ pathLength: 1, x: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                    {/* L */}
                    <motion.path
                      d="M66 26V70H94"
                      stroke="currentColor"
                      strokeWidth="7.5"
                      strokeLinecap="square"
                      strokeLinejoin="miter"
                      initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.7, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    />
                    {/* M */}
                    <motion.path
                      d="M108 70V26L127 52L146 26V70"
                      stroke="currentColor"
                      strokeWidth="7.5"
                      strokeLinecap="square"
                      strokeLinejoin="miter"
                      initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.85, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </svg>
                </motion.button>
              </div>

              {/* Pre-LM Loading Bar -> Morphs into Press LM / ENTER CTA */}
              <div className="mt-6 flex min-h-[78px] w-full max-w-[270px] flex-col items-center justify-center md:items-start">
                <AnimatePresence mode="wait">
                  {!isReady ? (
                    <motion.div
                      key="loading-meter"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10, transition: { duration: 0.25 } }}
                      className="w-full"
                    >
                      <div className="mb-2 flex items-center justify-between text-[11px] font-semibold tracking-[0.22em] text-[#60A5FA] uppercase">
                        <span>Preparing Journey</span>
                        <span className="font-mono">{introProgress}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#111B30]">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#60A5FA]"
                          style={{ width: `${introProgress}%` }}
                        />
                      </div>
                      <p className="mt-2.5 text-[11px] tracking-[0.16em] text-[#94A3B8] uppercase">
                        Initializing LM Emblem…
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="ready-cta"
                      initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="flex flex-col items-center gap-2.5 md:items-start"
                    >
                      <motion.button
                        type="button"
                        onClick={handleEnter}
                        whileHover={reduceMotion ? undefined : { scale: 1.04 }}
                        whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                        className="cursor-pointer rounded-full border border-[#60A5FA]/75 bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#60A5FA] bg-[length:200%_100%] px-9 py-3 text-xs font-bold tracking-[0.34em] text-[#F8FAFC] uppercase shadow-[0_0_36px_rgba(37,99,235,0.5),inset_0_1px_0_rgba(255,255,255,0.28)] transition-all duration-300 hover:border-[#93C5FD] hover:bg-right hover:shadow-[0_0_50px_rgba(96,165,250,0.65)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
                      >
                        Press LM · Enter
                      </motion.button>
                      <span className="text-[10px] font-medium tracking-[0.22em] text-[#93C5FD]/85 uppercase">
                        Tap LM Logo or press Enter
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
