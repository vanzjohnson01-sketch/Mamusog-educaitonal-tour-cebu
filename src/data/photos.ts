import type { DestinationId } from './itinerary';

export interface PhotoAsset {
  src: string;
  thumbnailSrc: string;
}

function photoFiles(folder: string, count: number): PhotoAsset[] {
  return Array.from(
    { length: count },
    (_, index) => {
      const filename = `photo-${String(index + 1).padStart(2, '0')}`;
      return {
        src: `/educ-tour/${folder}/${filename}.webp`,
        thumbnailSrc: `/educ-tour/${folder}/${filename}-640.webp`,
      };
    },
  );
}

export const coverPhotos = photoFiles('cover', 5);

export const photosByDestination: Record<DestinationId, readonly PhotoAsset[]> = {
  'mariosoft': photoFiles('mariosoft', 2),
  'cubeworks': photoFiles('cubeworks', 2),
  'bai-hotel': photoFiles('bai-hotel', 2),
  'rivan-it': photoFiles('rivan-it', 9),
  'mata-technologies': photoFiles('mata-technologies', 2),
  'anjo-world': photoFiles('anjo-world', 4),
  'sansan-global': photoFiles('sansan-global', 4),
  'magellans-cross': photoFiles('magellans-cross', 2),
  'basilica-santo-nino': [],
  'pagasa-planetarium': photoFiles('pagasa-planetarium', 2),
};
