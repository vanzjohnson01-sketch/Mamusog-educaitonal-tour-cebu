import { Mail, Phone, UserRound } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const CONTACT_NAME = 'Lizandro V. Mamusog';
const CONTACT_EMAIL = 'lizandro.mamusog@hcdc.edu.ph';
const CONTACT_PHONE = '09954218718';

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-ink/10">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-24 md:grid-cols-2 md:items-end md:px-8">
        <Reveal>
          <SectionHeading
            id="contact"
            eyebrow="Contact"
            title="Let’s connect."
            description="Have a question or want to get in touch? Reach out using the details below."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <address className="not-italic">
            <p className="flex items-center gap-3 text-xl font-semibold">
              <UserRound className="size-5 shrink-0 text-accent" aria-hidden="true" />
              {CONTACT_NAME}
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="animated-underline mt-5 flex w-fit max-w-full items-center gap-3 rounded-xl bg-ink/5 px-4 py-3 font-medium text-accent transition-colors duration-500 hover:bg-ink/10 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Mail className="size-5 shrink-0" aria-hidden="true" />
              <span className="break-all">{CONTACT_EMAIL}</span>
            </a>
            <a
              href="tel:+639954218718"
              className="animated-underline mt-3 flex w-fit items-center gap-3 rounded-xl bg-ink/5 px-4 py-3 font-medium text-accent transition-colors duration-500 hover:bg-ink/10 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Phone className="size-5 shrink-0" aria-hidden="true" />
              {CONTACT_PHONE}
            </a>
          </address>
        </Reveal>
      </div>

      <footer className="border-t border-ink/10">
        <Reveal>
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-8">
            <p>© {year} Three-Day Educational Tour</p>
            <a href="#home" className="animated-underline hover:text-ink focus-visible:outline-2 focus-visible:outline-accent">
              Back to top
            </a>
          </div>
        </Reveal>
      </footer>
    </section>
  );
}
