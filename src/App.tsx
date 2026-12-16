import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { TourProvider } from './context/TourContext';
import MainLayout from './layouts/MainLayout';
import DayDetailPage from './pages/DayDetailPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';

function AnimatedRoutes() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 14, scale: 0.988, filter: 'blur(8px)' }
        }
        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
        exit={
          reduceMotion
            ? undefined
            : { opacity: 0, y: -12, scale: 0.992, filter: 'blur(6px)' }
        }
        transition={{ duration: reduceMotion ? 0.01 : 0.48, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/day/:dayId" element={<DayDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <TourProvider>
        <MainLayout>
          <AnimatedRoutes />
        </MainLayout>
      </TourProvider>
    </ThemeProvider>
  );
}
