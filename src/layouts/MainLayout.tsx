import type { ReactNode } from 'react';
import { useScrollMemory } from '../hooks/useScrollMemory';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import AmbientBackground from '../components/common/AmbientBackground';
import BackToTop from '../components/common/BackToTop';
import CustomCursor from '../components/common/CustomCursor';
import Footer from '../components/common/Footer';
import LoadingScreen from '../components/common/LoadingScreen';
import Navbar from '../components/common/Navbar';
import PhotoLightbox from '../components/common/PhotoLightbox';
import ScrollProgressBar from '../components/common/ScrollProgressBar';

export default function MainLayout({ children }: { children: ReactNode }) {
  useSmoothScroll();
  useScrollMemory();

  return (
    <div className="relative min-h-screen bg-canvas text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <AmbientBackground />
      <LoadingScreen />
      <ScrollProgressBar />
      <CustomCursor />
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
      <BackToTop />
      <PhotoLightbox />
    </div>
  );
}
