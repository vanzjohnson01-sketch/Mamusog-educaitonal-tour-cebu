import { createContext, useContext, useState, type ReactNode } from 'react';
import type { DestinationId } from '../constants/itinerary';

export interface LightboxPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

interface TourContextValue {
  hasEntered: boolean;
  enterSite: () => void;
  focusedDestinationId: DestinationId | null;
  focusDestinationOnMap: (id: DestinationId) => void;
  clearFocusedDestination: () => void;
  lightbox: { photos: LightboxPhoto[]; index: number } | null;
  openLightbox: (photos: LightboxPhoto[], index?: number) => void;
  closeLightbox: () => void;
}

const TourContext = createContext<TourContextValue | undefined>(undefined);

export function TourProvider({ children }: { children: ReactNode }) {
  const [hasEntered, setHasEntered] = useState(false);
  const [focusedDestinationId, setFocusedDestinationId] = useState<DestinationId | null>(null);
  const [lightbox, setLightbox] = useState<{ photos: LightboxPhoto[]; index: number } | null>(null);

  const enterSite = () => setHasEntered(true);

  const focusDestinationOnMap = (id: DestinationId) => {
    setFocusedDestinationId(id);
    const mapEl = document.getElementById('route-map');
    if (mapEl) {
      mapEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const clearFocusedDestination = () => setFocusedDestinationId(null);

  const openLightbox = (photos: LightboxPhoto[], index = 0) => {
    if (photos.length === 0) return;
    setLightbox({ photos, index: Math.max(0, Math.min(index, photos.length - 1)) });
  };

  const closeLightbox = () => setLightbox(null);

  return (
    <TourContext.Provider
      value={{
        hasEntered,
        enterSite,
        focusedDestinationId,
        focusDestinationOnMap,
        clearFocusedDestination,
        lightbox,
        openLightbox,
        closeLightbox,
      }}
    >
      {children}
    </TourContext.Provider>
  );
}

export function useTourContext(): TourContextValue {
  const ctx = useContext(TourContext);
  if (!ctx) {
    throw new Error('useTourContext must be used inside TourProvider');
  }
  return ctx;
}
