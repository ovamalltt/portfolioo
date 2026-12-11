import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  CONTACT_TOPICS,
  PROCESS_STEPS,
  WHATSAPP_URL,
} from '../data/portfolioData';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  type ContactFormData,
  validateContactForm,
} from '../utils/portfolioLogic';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTopic?: string;
}

const INITIAL_FORM: ContactFormData = {
  name: '',
  email: '',
  topic: CONTACT_TOPICS[0],
  message: '',
};

export function ContactModal({ isOpen, onClose, initialTopic }: ContactModalProps) {
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submittedChannel, setSubmittedChannel] = useState<'whatsapp' | 'email' | null>(null);

  useEffect(() => {
    if (isOpen && initialTopic) {
      setForm((prev) => ({ ...prev, topic: initialTopic }));
    }
  }, [isOpen, initialTopic]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleActionClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    channel: 'whatsapp' | 'email',
  ) => {
    const validationError = validateContactForm(form);
    if (validationError) {
      event.preventDefault();
      setError(validationError);
      setSubmittedChannel(null);
      return;
    }
    setError(null);
    setSubmittedChannel(channel);
  };

  const whatsappHref = buildWhatsAppUrl(form);
  const mailtoHref = buildMailtoUrl(form);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#000000]/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl my-auto"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact dialog"
              className="absolute -top-3 -right-2 sm:top-4 sm:right-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#EAE4D5] text-[#000000] border border-[#000000] hover:bg-[#000000] hover:text-[#F2F2F2] transition-colors cursor-pointer shadow-md"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
              {/* Left Card (#EAE4D5) */}
              <div className="lg:col-span-5 bg-[#EAE4D5] text-[#000000] border border-[#000000] rounded-3xl p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <p className="font-mono-tech text-xs tracking-[0.08em] lowercase text-[#000000]/75">
                    ( work with me )
                  </p>
                  <h2
                    id="contact-modal-title"
                    className="mt-4 font-display font-extrabold text-[clamp(2.2rem,4vw,3.35rem)] leading-[0.95] tracking-[-0.04em] text-[#000000]"
                  >
                    Let&apos;s make it sharp.
                  </h2>

                  <ol className="mt-8 border-t border-[#B6B09F]">
                    {PROCESS_STEPS.map((step) => (
                      <li
                        key={step.index}
                        className="py-4 border-b border-[#B6B09F] flex items-center gap-4"
                      >
                        <span className="font-mono-tech text-xs font-bold text-[#000000]/65">
                          {step.index}
                        </span>
                        <span className="font-display font-bold text-lg sm:text-xl tracking-tight text-[#000000]">
                          {step.label}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-8 space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#000000] text-[#F2F2F2] px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[0.08em]">
                    <span aria-hidden="true">●</span>
                    <span>AVAILABLE FOR PROJECTS &amp; COLLAB</span>
                  </div>

                  <div>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full rounded-full border border-[#000000] bg-[#F2F2F2] text-[#000000] px-5 py-3 font-mono-tech text-xs font-bold uppercase tracking-wider hover:bg-[#000000] hover:text-[#F2F2F2] transition-colors"
                    >
                      <span>CHAT ON WHATSAPP</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Card (#000000) */}
              <div className="lg:col-span-7 bg-[#000000] text-[#F2F2F2] border border-[#B6B09F]/50 rounded-3xl p-7 sm:p-9">
                <h3 className="font-display font-extrabold text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.02] tracking-[-0.04em] text-[#F2F2F2] pr-8">
                  Say hi — tell me what you&apos;re cooking.
                </h3>
                <p className="mt-3 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#EAE4D5]/80">
                  BASED IN JAKARTA &amp; BEKASI · OPEN FOR COLLABORATION
                </p>

                <form
                  onSubmit={(e) => e.preventDefault()}
                  noValidate
                  className="mt-7 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#B6B09F] mb-2"
                      >
                        NAME
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (error) setError(null);
                        }}
                        placeholder="Your name"
                        className="w-full rounded-xl bg-[#1A1A1A] border border-[#B6B09F]/40 px-4 py-3 text-sm text-[#F2F2F2] placeholder:text-[#B6B09F]/55 focus:border-[#EAE4D5] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#B6B09F] mb-2"
                      >
                        EMAIL
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (error) setError(null);
                        }}
                        placeholder="you@domain.com"
                        className="w-full rounded-xl bg-[#1A1A1A] border border-[#B6B09F]/40 px-4 py-3 text-sm text-[#F2F2F2] placeholder:text-[#B6B09F]/55 focus:border-[#EAE4D5] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#B6B09F] mb-2"
                    >
                      TOPIC / SCOPE
                    </label>
                    <select
                      id="contact-topic"
                      value={form.topic}
                      onChange={(e) => setForm((prev) => ({ ...prev, topic: e.target.value }))}
                      className="w-full rounded-xl bg-[#1A1A1A] border border-[#B6B09F]/40 px-4 py-3 text-sm text-[#F2F2F2] focus:border-[#EAE4D5] focus:outline-none"
                    >
                      {CONTACT_TOPICS.map((topic) => (
                        <option key={topic} value={topic} className="bg-[#000000] text-[#F2F2F2]">
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#B6B09F] mb-2"
                    >
                      MESSAGE
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (error) setError(null);
                      }}
                      placeholder="Tell me about the project, idea, or timeline..."
                      className="w-full rounded-xl bg-[#1A1A1A] border border-[#B6B09F]/40 px-4 py-3 text-sm text-[#F2F2F2] placeholder:text-[#B6B09F]/55 focus:border-[#EAE4D5] focus:outline-none resize-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="font-mono-tech text-xs text-[#EAE4D5] bg-[#1A1A1A] border border-[#EAE4D5] rounded-lg px-3.5 py-2.5"
                    >
                      {error}
                    </p>
                  )}

                  {submittedChannel && !error && (
                    <p
                      role="status"
                      className="font-mono-tech text-xs text-[#EAE4D5] bg-[#1A1A1A] border border-[#B6B09F]/50 rounded-lg px-3.5 py-2.5"
                    >
                      {submittedChannel === 'whatsapp'
                        ? 'Pre-filled message ready — opening WhatsApp.'
                        : 'Pre-filled draft ready — opening your email client.'}
                    </p>
                  )}

                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => handleActionClick(e, 'whatsapp')}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#EAE4D5] text-[#000000] px-5 py-3.5 font-mono-tech text-xs font-bold uppercase tracking-wider hover:bg-[#F2F2F2] transition-colors whitespace-nowrap"
                    >
                      <span>SEND VIA WHATSAPP</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>

                    <a
                      href={mailtoHref}
                      onClick={(e) => handleActionClick(e, 'email')}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#EAE4D5] bg-transparent text-[#EAE4D5] px-5 py-3.5 font-mono-tech text-xs font-bold uppercase tracking-wider hover:bg-[#EAE4D5] hover:text-[#000000] transition-colors whitespace-nowrap"
                    >
                      <span>SEND VIA EMAIL</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
