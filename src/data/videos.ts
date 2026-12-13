export interface TourVideo {
  id: string;
  title: string;
  src: string;
  poster: string;
}

export const tourVideos: TourVideo[] = Array.from({ length: 8 }, (_, index) => {
  const number = String(index + 1).padStart(2, '0');

  return {
    id: `tour-video-${number}`,
    title: `Edutour memory ${number}`,
    src: `/educ-tour/videos/video-${number}.mp4`,
    poster: `/educ-tour/videos/poster-${number}.jpg`,
  };
});
