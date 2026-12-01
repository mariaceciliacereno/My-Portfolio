import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { OWNER_PROFILE } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/mariaceciliacereno' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  { label: 'Upwork', href: 'https://www.upwork.com' },
  { label: 'JobStreet', href: 'https://www.jobstreet.com' },
  { label: 'Indeed', href: 'https://www.indeed.com' },
  { label: 'Glassdoor', href: 'https://www.glassdoor.com' },
];

export function ContactAndNewsletter() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('IT Support or Office Operations Role');
  const [message, setMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    soundEngine.playSfx('click');
    try {
      await navigator.clipboard.writeText(OWNER_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setContactError('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      soundEngine.playSfx('click');
      setContactError('Please fill in your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      soundEngine.playSfx('click');
      setContactError('Please enter a valid email address.');
      return;
    }

    soundEngine.playSfx('chime');
    setContactSubmitted(true);
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    setNewsletterError('');

    if (!newsletterEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      soundEngine.playSfx('click');
      setNewsletterError('Please enter a valid email address to subscribe.');
      return;
    }

    soundEngine.playSfx('chime');
    setNewsletterSubscribed(true);
  };

  return (
    <section className="relative z-10 mx-auto max-w-6xl px-6 pb-12 pt-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 gap-8 lg:grid-cols-12"
      >
        <div className="rounded-2xl border border-[#d4af37]/25 bg-[#0c0718]/90 p-6 sm:p-8 lg:col-span-7">
          <p className="text-xs font-medium tracking-widest text-[#e4c15a] uppercase">
            Direct Inquiry
          </p>
          <h2 className="font-display mt-2 text-balance text-3xl font-bold text-slate-50 sm:text-4xl">
            Contact Me
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Reach out regarding Computer Science internships, office administration and IT support
            opportunities, or system and web development collaborations.
          </p>

          {contactSubmitted ? (
            <div className="mt-8 rounded-xl border border-[#d4af37]/40 bg-[#150e28] p-6">
              <p className="font-display text-2xl font-bold text-white">
                Message Received, {name}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Thank you for reaching out regarding{' '}
                <span className="text-[#e4c15a]">{topic}</span>. Your note has been logged for{' '}
                <span className="font-medium text-white">{OWNER_PROFILE.fullName}</span>. You can
                also email directly at{' '}
                <a
                  href={`mailto:${OWNER_PROFILE.email}`}
                  className="text-[#e4c15a] underline hover:text-[#f5dfa0]"
                >
                  {OWNER_PROFILE.email}
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playSfx('click');
                  setContactSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="mt-5 inline-flex min-h-[40px] items-center rounded-lg border border-[#d4af37]/40 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-100 hover:border-[#e4c15a]"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Juan Dela Cruz"
                    className="mt-1.5 w-full rounded-lg border border-purple-400/25 bg-[#07050f] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#d4af37] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@organization.com"
                    className="mt-1.5 w-full rounded-lg border border-purple-400/25 bg-[#07050f] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#d4af37] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-xs font-medium text-slate-300">
                  Inquiry Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-purple-400/25 bg-[#07050f] px-3.5 py-2.5 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                >
                  <option value="IT Support or Office Operations Role">
                    IT Support or Office Operations Role
                  </option>
                  <option value="Computer Science OJT / Internship">
                    Computer Science OJT / Internship
                  </option>
                  <option value="Web & System Development Project">
                    Web &amp; System Development Project
                  </option>
                  <option value="Academic or GitHub Collaboration">
                    Academic or GitHub Collaboration
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, office/IT support inquiries, or interview schedule..."
                  className="mt-1.5 w-full rounded-lg border border-purple-400/25 bg-[#07050f] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#d4af37] focus:outline-none"
                />
              </div>

              {contactError ? (
                <p role="alert" className="text-xs font-medium text-rose-300">
                  {contactError}
                </p>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="btn-antique-gold inline-flex min-h-[44px] items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e4c15a]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>

                <a
                  href={`mailto:${OWNER_PROFILE.email}`}
                  onClick={() => soundEngine.playSfx('click')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-[#e4c15a]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#e4c15a]" aria-hidden="true" />
                  <span>Open Email Client</span>
                </a>
              </div>
            </form>
          )}
        </div>

        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
          <div className="rounded-2xl border border-[#d4af37]/25 bg-[#0c0718]/90 p-6 sm:p-8">
            <p className="text-xs font-medium tracking-widest text-[#e4c15a] uppercase">
              Project Updates
            </p>
            <h3 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
              Portfolio &amp; CS Notes Newsletter
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Subscribe for updates on new Computer Science projects, system concepts, and learning
              milestones from Maria Cecilia Cereno.
            </p>

            {newsletterSubscribed ? (
              <div className="mt-5 rounded-xl border border-[#d4af37]/40 bg-[#150e28] p-4">
                <p className="text-sm font-semibold text-white">Subscribed Successfully</p>
                <p className="mt-1 text-xs text-slate-300">
                  <span className="text-[#e4c15a]">{newsletterEmail}</span> has been added to
                  Maria Cecilia Cereno’s update list.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playSfx('click');
                    setNewsletterSubscribed(false);
                    setNewsletterEmail('');
                  }}
                  className="mt-3 text-xs font-medium text-[#e4c15a] hover:text-[#f5dfa0]"
                >
                  Update subscription email
                </button>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="mt-5 space-y-3" noValidate>
                <div>
                  <label htmlFor="newsletter-email" className="sr-only">
                    Newsletter Email Address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full rounded-lg border border-purple-400/25 bg-[#07050f] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#d4af37] focus:outline-none"
                  />
                </div>

                {newsletterError ? (
                  <p role="alert" className="text-xs font-medium text-rose-300">
                    {newsletterError}
                  </p>
                ) : null}

                <button
                  type="submit"
                  className="btn-antique-gold inline-flex min-h-[44px] w-full items-center justify-center rounded-xl px-5 py-2.5 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e4c15a]"
                >
                  Subscribe for Updates
                </button>
              </form>
            )}
          </div>

          <div className="rounded-2xl border border-[#d4af37]/25 bg-[#0c0718]/90 p-6 sm:p-8">
            <h3 className="font-display text-2xl font-bold text-white">
              Direct Contact &amp; Profiles
            </h3>

            <div className="mt-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-purple-400/20 bg-[#07050f] px-4 py-3">
                <span className="font-mono-tabular truncate text-xs text-slate-200">
                  {OWNER_PROFILE.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[34px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-[#d4af37]/35 px-3 py-1 text-xs font-medium text-[#e4c15a] transition-colors hover:border-[#e4c15a] hover:text-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#e4c15a]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 px-1 pt-1 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-[#e4c15a]" aria-hidden="true" />
                  <span className="font-mono-tabular">{OWNER_PROFILE.phone}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#e4c15a]" aria-hidden="true" />
                  <span>{OWNER_PROFILE.location}</span>
                </span>
              </div>
            </div>

            <div className="mt-5 border-t border-purple-400/15 pt-4">
              <p className="text-xs font-medium text-slate-400">Social &amp; Career Links</p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => soundEngine.playSfx('click')}
                    className="inline-flex min-h-[38px] items-center rounded-lg border border-purple-400/20 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#d4af37]/60 hover:text-[#f5dfa0]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
