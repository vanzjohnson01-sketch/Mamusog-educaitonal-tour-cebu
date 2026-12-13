import { useState } from 'react';
import PhotoViewer from './PhotoViewer';
import Reveal from './Reveal';
import ScrollImage from './ScrollImage';
import SectionHeading from './SectionHeading';

const certificate = {
  id: 'educational-tour-certificate',
  src: '/educ-tour/certificate.jpg',
  alt: 'Certificate of completion awarded to Lizandro V. Mamusog for the Educational Tour in Cebu, November 25–27, 2026.',
  caption: 'Certificate of Completion · Educational Tour in Cebu',
};

export default function CertificateShowcase() {
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  return (
    <section id="certificate" aria-labelledby="certificate-title" className="border-t border-ink/10">
      <div className="mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
        <Reveal>
          <SectionHeading
            id="certificate"
            eyebrow="Certificate · November 25–27, 2026"
            title="A keepsake from the journey."
            description="A certificate recognizing the successful completion of the educational tour in Cebu."
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-10 md:mt-12">
          <figure className="mx-auto max-w-6xl">
            <button
              type="button"
              onClick={() => setIsViewerOpen(true)}
              aria-label="View the certificate at full size"
              className="group block w-full cursor-zoom-in overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white p-2 shadow-lg transition duration-500 hover:-translate-y-1 hover:shadow-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:p-4"
            >
              <span className="block overflow-hidden rounded-[1.25rem]">
                <ScrollImage
                  src={certificate.src}
                  alt={certificate.alt}
                  width={2048}
                  height={1613}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full object-contain"
                />
              </span>
            </button>
            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1 text-sm text-muted">
              <span>Certificate of Completion · Educational Tour in Cebu</span>
              <span>Click or tap to view the original at full size</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>

      {isViewerOpen && (
        <PhotoViewer photos={[certificate]} initialIndex={0} onClose={() => setIsViewerOpen(false)} />
      )}
    </section>
  );
}
