import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ContactSection from '../components/contact/ContactSection';
import GallerySection from '../components/gallery/GallerySection';
import VideoSection from '../components/gallery/VideoSection';
import HeroSection from '../components/hero/HeroSection';
import OverviewSection from '../components/hero/OverviewSection';
import DayStorySection from '../components/itinerary/DayStorySection';
import RouteMapSection from '../components/map/RouteMapSection';
import ReflectionSection from '../components/reflection/ReflectionSection';
import { days } from '../constants/itinerary';

export default function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <>
      <HeroSection />
      <OverviewSection />
      {days.map((day) => (
        <DayStorySection key={day.id} day={day} />
      ))}
      <RouteMapSection />
      <GallerySection />
      <VideoSection />
      <ReflectionSection />
      <ContactSection />
    </>
  );
}
