import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Send, UserRound } from 'lucide-react';
import { CONTACT_INFO } from '../../constants/contact';
import Reveal from '../common/Reveal';
import MagneticButton from '../common/MagneticButton';
import SectionHeading from '../common/SectionHeading';

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Cebu Educational Tour Portfolio — Message from ${senderName || 'Visitor'}`,
    );
    const body = encodeURIComponent(message || 'Hello Lizandro, I viewed your Cebu Educational Tour Portfolio.');
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Details */}
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                id="contact"
                eyebrow="Get in Touch"
                title="Let’s"
                highlight="connect."
                description="Have questions about our Cebu educational tour, the companies we visited, or this portfolio? Reach out directly below."
              />

              <div className="glass-panel mt-8 space-y-4 rounded-[2rem] p-6">
                <div className="flex items-center gap-3.5">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#60A5FA] text-white shadow-md shadow-[#2563EB]/30">
                    <UserRound className="size-5" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold text-ink">{CONTACT_INFO.name}</p>
                    <p className="text-xs text-muted">{CONTACT_INFO.institution}</p>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2">
                  <div className="flex items-center justify-between gap-2 rounded-2xl border border-border bg-surface-alt/60 px-4 py-3">
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-ink transition hover:text-accent"
                    >
                      <Mail className="size-4 shrink-0 text-accent" />
                      <span className="truncate">{CONTACT_INFO.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
                      aria-label="Copy email address"
                      className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-surface text-muted transition hover:text-accent"
                    >
                      {copiedField === 'email' ? (
                        <Check className="size-4 text-[#60A5FA]" />
                      ) : (
                        <Copy className="size-3.5" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-2xl border border-border bg-surface-alt/60 px-4 py-3">
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="flex items-center gap-2.5 text-sm font-medium text-ink transition hover:text-accent"
                    >
                      <Phone className="size-4 shrink-0 text-accent" />
                      <span>{CONTACT_INFO.phoneDisplay}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(CONTACT_INFO.phoneDisplay, 'phone')}
                      aria-label="Copy phone number"
                      className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-surface text-muted transition hover:text-accent"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="size-4 text-[#60A5FA]" />
                      ) : (
                        <Copy className="size-3.5" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-2xl border border-border bg-surface-alt/40 px-4 py-3 text-xs text-muted">
                    <MapPin className="size-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" />
                    <span>{CONTACT_INFO.location}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Quick Message Composer */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <form
                onSubmit={handleSubmit}
                className="glass-panel rounded-[2rem] p-6 sm:p-8"
              >
                <h3 className="font-display text-xl font-bold text-ink">Send a Quick Note</h3>
                <p className="mt-1 text-sm text-muted">
                  Compose a message directly to my email client with one click.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="e.g. Maria Santos"
                      className="mt-2 w-full rounded-2xl border border-border bg-surface/80 px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ask about a destination, share feedback, or say hello..."
                      className="mt-2 w-full resize-none rounded-2xl border border-border bg-surface/80 px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <MagneticButton type="submit" variant="primary" size="md">
                    <Send className="size-4" />
                    <span>Open in Email App</span>
                  </MagneticButton>
                  {submitted && (
                    <span className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                      Email draft prepared for {CONTACT_INFO.email}
                    </span>
                  )}
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
