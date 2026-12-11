import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { INSTAGRAM_URL, LINKEDIN_URL, RESUME_URL } from '../data/portfolioData';

interface NavbarProps {
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { index: '01', label: 'Work', href: '#work' },
  { index: '02', label: 'Capabilities', href: '#services' },
  { index: '03', label: 'Receipt', href: '#experience' },
  { index: '04', label: 'Credentials', href: '#credentials' },
];

export function Navbar({ onOpenContact }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleMobileContact = () => {
    setMobileOpen(false);
    onOpenContact();
  };

  return (
    <>
      <header className="sticky top-3 z-50 px-3 sm:px-6 pointer-events-none">
        <div className="max-w-7xl mx-auto pointer-events-auto rounded-full px-5 sm:px-7 py-2.5 sm:py-3 border border-[#B6B09F] bg-[#F2F2F2]/90 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.06)] flex items-center justify-between gap-6">
          <a
            href="#top"
            className="font-display text-xl sm:text-2xl font-extrabold tracking-[-0.04em] text-[#000000] whitespace-nowrap shrink-0"
          >
            akmal.
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono-tech text-xs font-medium tracking-[0.08em] uppercase text-[#000000] hover:underline underline-offset-4 decoration-[#000000] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenContact}
              className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-[#000000] text-[#F2F2F2] px-5 py-2 text-xs font-mono-tech font-medium tracking-wide hover:bg-[#000000]/85 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>let&apos;s talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-hidden={mobileOpen}
              tabIndex={mobileOpen ? -1 : 0}
              aria-label="Open navigation menu"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#EAE4D5] border border-[#000000] text-[#000000] cursor-pointer"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden fixed inset-0 z-50 bg-[#000000] text-[#EAE4D5] flex flex-col justify-between px-6 pt-6 pb-8 overflow-y-auto"
          >
            {/* Top Bar inside Overlay */}
            <div className="flex items-center justify-between">
              <a
                href="#top"
                onClick={() => setMobileOpen(false)}
                className="font-display text-2xl font-extrabold tracking-[-0.04em] text-[#EAE4D5]"
              >
                akmal.
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#EAE4D5] border border-[#EAE4D5] text-[#000000] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Large Editorial Navigation Links */}
            <nav aria-label="Mobile navigation" className="my-8 divide-y divide-[#B6B09F]/25 border-y border-[#B6B09F]/25">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between py-4 text-[#EAE4D5] hover:text-[#F2F2F2] transition-colors"
                >
                  <span className="font-display font-extrabold text-4xl tracking-[-0.04em]">
                    {item.label}
                  </span>
                  <span className="font-mono-tech text-xs text-[#B6B09F]">{item.index}</span>
                </a>
              ))}
            </nav>

            {/* Prominent Action CTAs */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={handleMobileContact}
                className="w-full inline-flex items-center justify-between rounded-full bg-[#EAE4D5] text-[#000000] px-6 py-4 font-mono-tech text-xs font-bold uppercase tracking-[0.12em] cursor-pointer"
              >
                <span>LET&apos;S TALK</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-between rounded-full border border-[#EAE4D5] text-[#EAE4D5] px-6 py-4 font-mono-tech text-xs font-bold uppercase tracking-[0.12em]"
              >
                <span>RESUME / CV</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <div className="pt-4 flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#B6B09F]">
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#EAE4D5]">
                  Instagram ↗
                </a>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#EAE4D5]">
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
