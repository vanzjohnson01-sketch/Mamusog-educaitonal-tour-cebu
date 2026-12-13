import { motion, useReducedMotion } from 'framer-motion';
import { tourVideos } from '../data/videos';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function VideoGallery() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="video-gallery"
      aria-labelledby="video-gallery-title"
      className="mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32"
    >
      <Reveal>
        <SectionHeading
          id="video-gallery"
          eyebrow={`Motion diary · ${tourVideos.length} videos`}
          title="The tour, in motion."
          description="Short clips from the Edutour, each ready to play with controls and a preview from the video."
        />
      </Reveal>

      <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {tourVideos.map((video, index) => (
          <li key={video.id} className="min-w-0">
            <Reveal delay={Math.min(index * 0.04, 0.24)} className="h-full">
              <motion.figure
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ duration: reduceMotion ? 0.01 : 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group h-full overflow-hidden rounded-[1.5rem] border border-ink/10 bg-ink/5 shadow-lg shadow-ink/5"
              >
                <video
                  src={video.src}
                  poster={video.poster}
                  controls
                  preload="none"
                  playsInline
                  width="576"
                  height="1024"
                  aria-labelledby={`${video.id}-title`}
                  className={`aspect-[9/16] w-full bg-canvas object-cover transition-transform duration-700 ease-out ${
                    reduceMotion ? '' : 'group-hover:scale-[1.015]'
                  }`}
                >
                  <p>
                    Your browser cannot play this video.{' '}
                    <a href={video.src} className="underline">Open the video file.</a>
                  </p>
                </video>
                <figcaption className="p-4">
                  <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
                    Video {String(index + 1).padStart(2, '0')} / {tourVideos.length}
                  </p>
                  <h3 id={`${video.id}-title`} className="mt-1 font-semibold text-ink">
                    {video.title}
                  </h3>
                </figcaption>
              </motion.figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
