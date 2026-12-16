import { Film } from 'lucide-react';
import { tourVideos } from '../../constants/videos';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

export default function VideoSection() {
  return (
    <section id="videos" aria-labelledby="videos-title" className="relative border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="videos"
            eyebrow="Motion Memories"
            title="Short reels from"
            highlight="the road."
            description="Eight candid video clips captured between tech hubs, city crossings, and heritage walks."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tourVideos.map((video, idx) => (
            <Reveal key={video.id} delay={Math.min(idx * 0.05, 0.25)}>
              <div className="glass-panel hover-lift overflow-hidden rounded-3xl p-3">
                <div className="overflow-hidden rounded-2xl bg-slate-950">
                  <video
                    controls
                    playsInline
                    preload="none"
                    poster={video.poster}
                    className="aspect-[9/12] w-full object-cover"
                  >
                    <source src={video.src} type="video/mp4" />
                  </video>
                </div>
                <div className="mt-3 flex items-center justify-between px-1">
                  <div>
                    <p className="font-display text-sm font-bold text-ink">{video.title}</p>
                    <p className="text-xs text-muted">{video.subtitle}</p>
                  </div>
                  <Film className="size-4 shrink-0 text-accent" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
