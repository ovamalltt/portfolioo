import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, Check } from 'lucide-react';
import {
  CONTACT_EMAIL,
  FOOTER_STICKERS,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  RESUME_URL,
  WHATSAPP_URL,
} from '../data/portfolioData';

interface FooterSectionProps {
  onOpenContact: () => void;
}

function StickerBadge({
  label,
  shape,
  tone,
  initialRotate,
  constraintsRef,
}: {
  label: string;
  shape: 'scallop' | 'starburst' | 'pill' | 'hexagon' | 'flower';
  tone: 'sand' | 'taupe' | 'offwhite';
  initialRotate: number;
  constraintsRef: React.RefObject<HTMLDivElement | null>;
}) {
  const fill =
    tone === 'sand' ? '#EAE4D5' : tone === 'taupe' ? '#B6B09F' : '#F2F2F2';

  return (
    <motion.div
      drag
      dragConstraints={constraintsRef}
      dragElastic={0.45}
      dragMomentum
      initial={{ rotate: initialRotate }}
      whileHover={{ scale: 1.1, rotate: initialRotate * -1 }}
      whileDrag={{ scale: 1.14, zIndex: 30, cursor: 'grabbing' }}
      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
      className="cursor-grab active:cursor-grabbing touch-none select-none shrink-0"
      aria-label={`Draggable ${label} sticker`}
    >
      {shape === 'pill' ? (
        <div
          className="px-4 py-2 sm:px-6 sm:py-3 rounded-full border-2 border-[#000000] shadow-[4px_4px_0px_rgba(234,228,213,0.28)]"
          style={{ backgroundColor: fill, color: '#000000' }}
        >
          <span className="font-display font-extrabold text-sm sm:text-xl tracking-tight lowercase">
            {label}
          </span>
        </div>
      ) : (
        <div className="relative w-20 h-20 sm:w-28 sm:h-28 flex items-center justify-center">
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]" aria-hidden="true">
            {shape === 'scallop' && (
              <path
                d="M60 4 C68 4 71 12 78 14 C85 16 92 10 98 16 C104 22 98 29 102 36 C106 43 115 44 116 52 C117 60 109 64 109 72 C109 80 116 85 112 92 C108 99 99 97 93 102 C87 107 87 115 79 116 C71 117 67 109 60 109 C53 109 49 117 41 116 C33 115 33 107 27 102 C21 97 12 99 8 92 C4 85 11 80 11 72 C11 64 3 60 4 52 C5 44 14 43 18 36 C22 29 16 22 22 16 C28 10 35 16 42 14 C49 12 52 4 60 4 Z"
                fill={fill}
                stroke="#000000"
                strokeWidth="2.5"
              />
            )}
            {shape === 'starburst' && (
              <polygon
                points="60,4 72,22 93,14 92,36 114,42 101,60 114,78 92,84 93,106 72,98 60,116 48,98 27,106 28,84 6,78 19,60 6,42 28,36 27,14 48,22"
                fill={fill}
                stroke="#000000"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            )}
            {shape === 'hexagon' && (
              <polygon
                points="60,6 108,33 108,87 60,114 12,87 12,33"
                fill={fill}
                stroke="#000000"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            )}
            {shape === 'flower' && (
              <path
                d="M60 8 C76 8 82 22 96 24 C110 26 114 42 106 56 C114 70 110 86 96 92 C86 96 76 112 60 112 C44 112 34 96 24 92 C10 86 6 70 14 56 C6 42 10 26 24 24 C38 22 44 8 60 8 Z"
                fill={fill}
                stroke="#000000"
                strokeWidth="2.5"
              />
            )}
          </svg>
          <span className="absolute font-display font-extrabold text-[11px] sm:text-base tracking-tight lowercase text-[#000000]">
            {label}
          </span>
        </div>
      )}
    </motion.div>
  );
}

export function FooterSection({ onOpenContact }: FooterSectionProps) {
  const [copied, setCopied] = useState(false);
  const [stickerLayoutKey, setStickerLayoutKey] = useState(0);
  const stickerZoneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)');
    const handleBreakpointChange = () => {
      setStickerLayoutKey((k) => k + 1);
    };
    mq.addEventListener('change', handleBreakpointChange);
    return () => mq.removeEventListener('change', handleBreakpointChange);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#000000] text-[#F2F2F2] border-t border-[#B6B09F]/40 pt-16 sm:pt-24 pb-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top Tag */}
        <p className="font-mono-tech text-xs tracking-[0.08em] lowercase text-[#EAE4D5]/80 mb-5">
          ( drop a line )
        </p>

        {/* Massive Clickable Single-Line Email */}
        <div className="pb-12 sm:pb-16 border-b border-[#B6B09F]/30">
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={`Copy email address ${CONTACT_EMAIL}`}
            className="group text-left w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EAE4D5]"
          >
            <span className="block font-display font-extrabold text-[clamp(1.02rem,4.6vw,4.35rem)] leading-[1.04] tracking-[-0.04em] text-[#EAE4D5] group-hover:text-[#F2F2F2] transition-colors whitespace-nowrap">
              {CONTACT_EMAIL}
            </span>
            <span className="mt-3 inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#B6B09F] group-hover:text-[#EAE4D5] transition-colors">
              click email to copy · or use the menu below
            </span>
          </button>

          {/* Toast Notification */}
          <AnimatePresence>
            {copied && (
              <motion.div
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.2 }}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#EAE4D5] text-[#000000] px-4 py-2 font-mono-tech text-xs font-bold"
              >
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copied to clipboard — {CONTACT_EMAIL}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Structured Links Columns (clean vertical stacks on mobile, columns on desktop) */}
        <div className="py-10 grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-[#B6B09F]/30">
          <div className="md:col-span-5">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#B6B09F] mb-4">
              MENU
            </p>
            <div className="flex flex-col md:flex-row md:flex-wrap items-start md:items-center gap-x-6 gap-y-3 font-mono-tech text-xs uppercase tracking-[0.08em] text-[#F2F2F2]">
              <a href="#work" className="hover:text-[#EAE4D5] hover:underline underline-offset-4">
                Work
              </a>
              <a href="#services" className="hover:text-[#EAE4D5] hover:underline underline-offset-4">
                Capabilities
              </a>
              <a href="#experience" className="hover:text-[#EAE4D5] hover:underline underline-offset-4">
                Receipt
              </a>
              <a href="#credentials" className="hover:text-[#EAE4D5] hover:underline underline-offset-4">
                Credentials
              </a>
              <button
                type="button"
                onClick={onOpenContact}
                className="hover:text-[#EAE4D5] hover:underline underline-offset-4 uppercase cursor-pointer text-left"
              >
                Contact
              </button>
            </div>
          </div>

          <div className="md:col-span-7 md:flex md:flex-col md:items-end">
            <div className="w-full md:w-auto">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#B6B09F] mb-4">
                SOCIAL &amp; DOCS
              </p>
              <div className="flex flex-col md:flex-row md:flex-wrap items-start md:items-center gap-x-6 gap-y-3 font-mono-tech text-xs uppercase tracking-[0.08em] text-[#F2F2F2]">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#EAE4D5] hover:underline underline-offset-4"
                >
                  Instagram ↗
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#EAE4D5] hover:underline underline-offset-4"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#EAE4D5] hover:underline underline-offset-4"
                >
                  WhatsApp ↗
                </a>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#EAE4D5] hover:underline underline-offset-4"
                >
                  Resume / CV ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright & Back to Top */}
        <div className="py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#B6B09F]">
          <p>© 2026 Muhammad Akmal Ramadhan</p>
          <p>JAKARTA · BEKASI, ID</p>
          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-1.5 text-[#EAE4D5] hover:text-[#F2F2F2] transition-colors uppercase cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Generous Bottom Draggable Stickers Sandbox */}
        <div
          key={stickerLayoutKey}
          ref={stickerZoneRef}
          className="relative mt-8 pt-6 pb-6 min-h-[240px] sm:min-h-[210px] overflow-hidden grid grid-cols-3 sm:flex sm:flex-wrap items-center justify-items-center sm:justify-between gap-4 sm:gap-6 border-t border-[#B6B09F]/20"
        >
          {FOOTER_STICKERS.map((sticker) => (
            <StickerBadge
              key={`${stickerLayoutKey}-${sticker.id}`}
              label={sticker.label}
              shape={sticker.shape}
              tone={sticker.tone}
              initialRotate={sticker.rotate}
              constraintsRef={stickerZoneRef}
            />
          ))}
        </div>
      </div>
    </footer>
  );
}
