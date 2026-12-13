import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { Compass, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navigationItems, sectionIds } from '../data/navigation';
import { useActiveSection } from '../hooks/useActiveSection';
import useTheme from '../hooks/useTheme';

export default function SiteNav() {
  const activeId = useActiveSection(sectionIds);
  const { isDark, toggleTheme } = useTheme();
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => setScrolled(latest > 36));

  useEffect(() => {
    setScrolled(scrollY.get() > 36);
  }, [scrollY]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl backdrop-saturate-150 transition-colors duration-600 ${
        scrolled ? 'border-ink/10 bg-canvas/90' : 'border-transparent bg-black/25'
      }`}
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent"
        style={{ scaleX: scrollYProgress }}
      />
      <nav
        aria-label="Primary"
        className="relative mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-4 px-4 md:px-8"
      >
        <motion.a
          href="#home"
          whileHover={reduceMotion ? undefined : { y: -1 }}
          transition={{ duration: reduceMotion ? 0.01 : 0.55, ease: [0.16, 1, 0.3, 1] }}
          className={`flex shrink-0 items-center gap-2.5 rounded-full text-sm font-semibold tracking-tight focus-visible:outline-2 ${
            scrolled ? 'text-ink focus-visible:outline-accent' : 'text-white focus-visible:outline-white'
          }`}
          onClick={() => setMenuOpen(false)}
        >
          <span
            className={`grid size-8 place-items-center rounded-full ${
              scrolled ? 'bg-ink text-canvas' : 'bg-white/15 text-white ring-1 ring-white/30'
            }`}
            >
            <Compass className="size-4" strokeWidth={1.7} aria-hidden="true" />
          </span>
          <span>Fieldnotes <span className={`font-normal ${scrolled ? 'text-muted' : 'text-white/70'}`}>/ Cebu</span></span>
        </motion.a>

        <ul className="hidden min-w-0 items-center gap-0.5 text-sm xl:flex">
          {navigationItems.map((item) => {
            const isActive = item.id === activeId;
            return (
              <li key={item.id}>
                <motion.a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  whileHover={reduceMotion ? undefined : { y: -2 }}
                  transition={{ duration: reduceMotion ? 0.01 : 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className={`animated-underline block rounded-full px-2.5 py-2 transition-colors focus-visible:outline-2 focus-visible:outline-accent xl:px-3 ${
                    isActive
                      ? (scrolled ? 'bg-ink text-canvas' : 'bg-white/20 text-white')
                      : (scrolled ? 'text-muted hover:bg-ink/5 hover:text-ink' : 'text-white/75 hover:bg-white/10 hover:text-white')
                  }`}
                >
                  {item.label}
                </motion.a>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          aria-pressed={isDark}
          onClick={toggleTheme}
          className={`grid size-10 shrink-0 place-items-center rounded-full border transition-colors focus-visible:outline-2 ${
            scrolled
              ? 'border-ink/10 text-ink hover:bg-ink/5 focus-visible:outline-accent'
              : 'border-white/35 text-white hover:bg-white/10 focus-visible:outline-white'
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isDark ? 'dark' : 'light'}
              initial={reduceMotion ? false : { opacity: 0, rotate: -35, scale: 0.8 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, rotate: 35, scale: 0.8 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {isDark ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
            </motion.span>
          </AnimatePresence>
        </button>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((open) => !open)}
          className={`grid size-10 shrink-0 place-items-center rounded-full border transition-colors focus-visible:outline-2 xl:hidden ${
            scrolled
              ? 'border-ink/10 text-ink hover:bg-ink/5 focus-visible:outline-accent'
              : 'border-white/35 text-white hover:bg-white/10 focus-visible:outline-white'
          }`}
        >
          {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-ink/10 bg-canvas px-4 py-4 shadow-xl xl:hidden"
          >
            <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-2">
              {navigationItems.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`animated-underline block rounded-2xl px-4 py-3 text-sm transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-accent ${
                        isActive ? 'bg-ink text-canvas' : 'bg-ink/5 text-ink hover:bg-ink/10'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
