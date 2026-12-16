import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS } from '../../constants/navigation';
import { useActiveSection } from '../../hooks/useActiveSection';
import { scrollToTarget } from '../../hooks/useSmoothScroll';
import { useThemeContext } from '../../context/ThemeContext';
import { useTourContext } from '../../context/TourContext';
import { cn } from '../../utils/cn';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isDark, toggleTheme } = useThemeContext();
  const { hasEntered } = useTourContext();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const activeSection = useActiveSection(SECTION_IDS);

  if (!hasEntered) return null;

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    if (isHome) {
      scrollToTarget(`#${id}`);
      return;
    }
    navigate(`/#${id}`);
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-[60] px-3 pt-3 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="glass-panel mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full px-4 py-2.5 sm:px-5"
      >
        <Link
          to="/"
          onClick={() => {
            setMobileOpen(false);
            if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-full"
        >
          <span className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] via-[#3B82F6] to-[#60A5FA] text-white shadow-md shadow-[#2563EB]/35 transition-transform duration-300 group-hover:rotate-12">
            <Compass className="size-4.5" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight text-ink">
              Fieldnotes
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
              Cebu Tour ’26
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              (isHome && activeSection === item.id) ||
              (!isHome && location.pathname === `/day/${item.id}`);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={cn(
                    'relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                    isActive ? 'text-white' : 'text-muted hover:text-ink',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] shadow-md shadow-[#2563EB]/30"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-border bg-surface/60 text-ink transition hover:border-accent/40 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-border bg-surface/60 text-ink transition hover:border-accent/40 lg:hidden"
          >
            {mobileOpen ? <X className="size-4.5" /> : <Menu className="size-4.5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="glass-panel mx-auto mt-2.5 max-w-7xl rounded-3xl p-4 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {NAV_ITEMS.map((item) => {
                const isActive = isHome && activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={cn(
                      'cursor-pointer rounded-2xl px-4 py-2.5 text-left text-sm font-semibold transition',
                      isActive
                        ? 'bg-gradient-to-r from-[#2563EB] to-[#60A5FA] text-white shadow-md shadow-[#2563EB]/25'
                        : 'bg-surface-alt/60 text-ink hover:bg-surface-alt',
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
