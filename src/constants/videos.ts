export interface TourVideo {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  poster: string;
}

const VIDEO_LABELS: readonly string[] = [
  'Departure & First Impressions',
  'Tech Hub Walkthrough',
  'Lab & Networking Moments',
  'Campus & Group Highlights',
  'Cebu City Transit Views',
  'Adventure & Snow World',
  'Heritage Walk in Old Cebu',
  'Closing Reflections & Finale',
];

export const tourVideos: TourVideo[] = Array.from({ length: 8 }, (_, index) => {
  const number = String(index + 1).padStart(2, '0');
  return {
    id: `tour-video-${number}`,
    title: `Field Reel ${number}`,
    subtitle: VIDEO_LABELS[index] ?? `Edutour memory ${number}`,
    src: `/educ-tour/videos/video-${number}.mp4`,
    poster: `/educ-tour/videos/poster-${number}.jpg`,
  };
});
