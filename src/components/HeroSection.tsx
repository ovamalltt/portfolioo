import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, RotateCw } from 'lucide-react';
import {
  HOUSE_RULES,
  MARQUEE_ITEMS,
  PORTRAIT_IMAGE_PATH,
  RESUME_URL,
  SOCIAL_HANDLE,
} from '../data/portfolioData';

export function HeroSection() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [portraitError, setPortraitError] = useState(false);
  const isDraggingRef = useRef(false);

  const handleCardToggle = () => {
    if (isDraggingRef.current) return;
    setIsFlipped((prev) => !prev);
  };

  return (
    <section id="top" className="relative overflow-hidden border-b border-[#B6B09F]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-14 lg:pt-10 lg:pb-20">
        {/* Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 pb-5 sm:pb-8 lg:pb-10 font-mono-tech text-[11px] sm:text-xs tracking-[0.06em] uppercase">
          <p className="text-[#000000]">
            creative director <span className="text-[#B6B09F] px-1">—</span> jakarta / bekasi, id
          </p>
          <p className="hidden sm:block text-[#000000]/80">( portfolio &apos;26 )</p>
        </div>

        {/* Main Split Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-8">
          {/* Left: Giant Split Typography */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="select-none">
              <h1 className="font-display font-extrabold text-[clamp(3.75rem,14vw,9.25rem)] leading-[0.86] tracking-[-0.04em] text-[#000000] lowercase">
                <span className="block">akmal</span>
                <span className="mt-2 sm:mt-3 flex items-center gap-4 sm:gap-6 sm:pl-14 lg:pl-20">
                  <span className="font-editorial italic font-normal tracking-[-0.02em] text-[clamp(3.75rem,13.5vw,8.75rem)] leading-[0.88]">
                    ramadhan
                  </span>
                  <svg
                    width="34"
                    height="34"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="text-[#B6B09F] shrink-0 w-7 h-7 sm:w-9 sm:h-9"
                  >
                    <path
                      d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
              </h1>
            </div>

            {/* Desktop Action Strip (hidden on <768px to keep mobile hero clean and spacious) */}
            <div className="hidden md:flex mt-10 flex-wrap items-center gap-4">
              <div className="inline-flex items-center gap-3 border border-[#000000] bg-[#EAE4D5] px-3.5 py-1.5">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#000000] font-medium">
                  visual branding · creative media
                </span>
              </div>
              <a
                href="#work"
                className="font-mono-tech text-xs uppercase tracking-widest text-[#000000] underline underline-offset-4 hover:opacity-70 transition-opacity whitespace-nowrap shrink-0"
              >
                selected work (05) ↓
              </a>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#000000] bg-transparent text-[#000000] px-4 py-1.5 font-mono-tech text-[11px] font-medium uppercase tracking-wider hover:bg-[#000000] hover:text-[#F2F2F2] transition-colors whitespace-nowrap shrink-0"
              >
                <span>RESUME / CV</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Hanging Lanyard & Interactive 3D Flip/Draggable ID Pass */}
          <div className="lg:col-span-5 flex flex-col items-center relative pt-2 lg:pt-0">
            {/* Authentic Fabric Lanyard Strap + Metal Clip (visible on BOTH mobile and desktop) */}
            <div
              aria-hidden="true"
              className="flex flex-col items-center -mt-2 sm:-mt-8 lg:-mt-20 mb-[-14px] z-20 pointer-events-none select-none"
            >
              <div className="w-10 h-20 sm:h-24 lg:h-28 bg-[#EAE4D5] border border-[#000000] flex items-center justify-center overflow-hidden shadow-[2px_0_0_rgba(0,0,0,0.12)] rotate-[3deg]">
                <span className="font-mono-tech text-[7.5px] sm:text-[8px] font-bold tracking-[0.12em] uppercase text-[#000000] -rotate-90 whitespace-nowrap">
                  AKMAL STUDIO
                </span>
              </div>
              <div className="w-7 h-5 -mt-1 rounded-sm bg-[#000000] border border-[#000000] flex items-center justify-center shadow-sm">
                <div className="w-3.5 h-1 rounded-full bg-[#B6B09F]" />
              </div>
            </div>

            {/* Draggable Container */}
            <motion.div
              drag
              dragSnapToOrigin
              dragElastic={0.35}
              dragTransition={{ bounceStiffness: 320, bounceDamping: 24 }}
              onDragStart={() => {
                isDraggingRef.current = true;
              }}
              onDragEnd={() => {
                setTimeout(() => {
                  isDraggingRef.current = false;
                }, 120);
              }}
              whileHover={{ rotate: 1.25, scale: 1.01 }}
              whileDrag={{ scale: 1.03, rotate: -2 }}
              className="relative z-10 cursor-grab active:cursor-grabbing touch-none"
              style={{ perspective: 1200 }}
            >
              <button
                type="button"
                onClick={handleCardToggle}
                aria-pressed={isFlipped}
                aria-label={
                  isFlipped
                    ? 'ID pass back showing house rules. Activate to flip to front.'
                    : 'All Access ID pass for Muhammad Akmal Ramadhan. Drag to pull or activate to flip to house rules.'
                }
                className="block text-left focus-visible:outline-2 focus-visible:outline-[#000000] focus-visible:outline-offset-4 rounded-2xl"
              >
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  className="relative w-[290px] sm:w-[320px] h-[460px] sm:h-[484px]"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* FRONT SIDE */}
                  <div
                    className="absolute inset-0 rounded-2xl bg-[#EAE4D5] border-2 border-[#000000] p-4 sm:p-5 flex flex-col justify-between shadow-[8px_10px_0px_#B6B09F]"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <div>
                      {/* Punch hole */}
                      <div className="w-14 h-2.5 rounded-full bg-[#F2F2F2] border border-[#000000] mx-auto mb-3.5" />

                      {/* Pass Header */}
                      <div className="flex items-center justify-between font-mono-tech text-[11px] font-bold tracking-[0.12em] uppercase text-[#000000] mb-3">
                        <span>ALL ACCESS ✦</span>
                        <span>NO. 026</span>
                      </div>

                      {/* Portrait Window */}
                      <div className="relative aspect-[4/4] w-full overflow-hidden rounded-xl border border-[#000000] bg-[#B6B09F]/30">
                        {!portraitError ? (
                          <img
                            src="/portfolioo/assets/aistudio/PORTOFINALBAHAN2_d07005af.png"
                            alt="Muhammad Akmal Ramadhan portrait"
                            referrerPolicy="no-referrer"
                            draggable={false}
                            onError={() => setPortraitError(true)}
                            className="w-full h-full object-cover object-top select-none"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-[#EAE4D5] text-[#000000] p-4 text-center">
                            <span className="font-display font-extrabold text-2xl">akmal.</span>
                            <span className="font-mono-tech text-xs mt-1">Creative Media &apos;26</span>
                          </div>
                        )}

                        <span className="absolute bottom-2.5 right-2.5 -rotate-3 bg-[#000000] text-[#F2F2F2] font-mono-tech text-[10px] font-bold tracking-[0.14em] uppercase px-3 py-1 rounded-full border border-[#EAE4D5]/40">
                          ON SET
                        </span>
                      </div>
                    </div>

                    {/* Identity Details + Barcode */}
                    <div className="pt-3">
                      <p className="font-display font-extrabold text-[17px] leading-tight tracking-tight text-[#000000]">
                        Muhammad Akmal Ramadhan
                      </p>
                      <div className="mt-1 flex items-center justify-between gap-2 font-mono-tech text-[10px] tracking-[0.04em] uppercase">
                        <span className="text-[#000000]/80">CREATIVE MEDIA &amp; VISUALS</span>
                        <span className="font-bold text-[#000000] whitespace-nowrap">JAKARTA / BEKASI</span>
                      </div>

                      {/* Tactile Barcode */}
                      <div className="mt-3 pt-2.5 border-t border-[#B6B09F] flex items-center justify-between gap-2">
                        <svg
                          viewBox="0 0 220 24"
                          className="w-full h-5 text-[#000000]"
                          aria-hidden="true"
                        >
                          <rect x="0" y="0" width="4" height="24" fill="currentColor" />
                          <rect x="7" y="0" width="2" height="24" fill="currentColor" />
                          <rect x="12" y="0" width="6" height="24" fill="currentColor" />
                          <rect x="22" y="0" width="2" height="24" fill="currentColor" />
                          <rect x="28" y="0" width="5" height="24" fill="currentColor" />
                          <rect x="36" y="0" width="2" height="24" fill="currentColor" />
                          <rect x="42" y="0" width="7" height="24" fill="currentColor" />
                          <rect x="53" y="0" width="3" height="24" fill="currentColor" />
                          <rect x="60" y="0" width="2" height="24" fill="currentColor" />
                          <rect x="66" y="0" width="6" height="24" fill="currentColor" />
                          <rect x="76" y="0" width="3" height="24" fill="currentColor" />
                          <rect x="83" y="0" width="2" height="24" fill="currentColor" />
                          <rect x="89" y="0" width="5" height="24" fill="currentColor" />
                          <rect x="98" y="0" width="7" height="24" fill="currentColor" />
                          <rect x="109" y="0" width="2" height="24" fill="currentColor" />
                          <rect x="115" y="0" width="4" height="24" fill="currentColor" />
                          <rect x="123" y="0" width="2" height="24" fill="currentColor" />
                          <rect x="129" y="0" width="6" height="24" fill="currentColor" />
                          <rect x="139" y="0" width="3" height="24" fill="currentColor" />
                          <rect x="146" y="0" width="2" height="24" fill="currentColor" />
                          <rect x="152" y="0" width="5" height="24" fill="currentColor" />
                          <rect x="161" y="0" width="2" height="24" fill="currentColor" />
                          <rect x="167" y="0" width="7" height="24" fill="currentColor" />
                          <rect x="178" y="0" width="3" height="24" fill="currentColor" />
                          <rect x="185" y="0" width="2" height="24" fill="currentColor" />
                          <rect x="191" y="0" width="6" height="24" fill="currentColor" />
                          <rect x="201" y="0" width="3" height="24" fill="currentColor" />
                          <rect x="208" y="0" width="4" height="24" fill="currentColor" />
                          <rect x="215" y="0" width="5" height="24" fill="currentColor" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* BACK SIDE */}
                  <div
                    className="absolute inset-0 rounded-2xl bg-[#EAE4D5] border-2 border-[#000000] p-5 sm:p-6 flex flex-col justify-between shadow-[8px_10px_0px_#B6B09F]"
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <div>
                      <div className="w-14 h-2.5 rounded-full bg-[#F2F2F2] border border-[#000000] mx-auto mb-4" />
                      <div className="flex items-center justify-between font-mono-tech text-[11px] font-bold tracking-[0.12em] uppercase text-[#000000] pb-4 border-b border-[#B6B09F]">
                        <span>PASS RULES</span>
                        <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                      </div>

                      <h2 className="font-editorial italic font-semibold text-4xl text-[#000000] mt-6 mb-6">
                        House rules.
                      </h2>

                      <ol className="space-y-4">
                        {HOUSE_RULES.map((item) => (
                          <li
                            key={item.index}
                            className="flex items-baseline gap-3 pb-3 border-b border-[#B6B09F]/70 last:border-b-0"
                          >
                            <span className="font-mono-tech text-sm font-bold text-[#B6B09F] bg-[#000000] px-1.5 py-0.5 rounded-sm shrink-0">
                              {item.index}
                            </span>
                            <span className="font-display font-semibold text-base text-[#000000]">
                              {item.rule}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="pt-4 border-t border-[#B6B09F] flex items-center justify-between font-mono-tech text-[11px] tracking-[0.06em] text-[#000000]">
                      <span>valid season &apos;26</span>
                      <span>{SOCIAL_HANDLE}</span>
                    </div>
                  </div>
                </motion.div>
              </button>
            </motion.div>

            {/* Micro-hint */}
            <p className="mt-4 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#000000]/75">
              ( PULL ME · TAP TO FLIP )
            </p>
          </div>
        </div>
      </div>

      {/* Infinite Kinetic Marquee */}
      <div className="border-t border-[#B6B09F] bg-[#EAE4D5]/60 py-3.5 overflow-hidden select-none">
        <div className="animate-marquee flex items-center whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0" aria-hidden={dup === 1}>
              {MARQUEE_ITEMS.map((item, idx) => (
                <span key={`${dup}-${idx}`} className="inline-flex items-center">
                  <span className="font-display font-bold text-sm sm:text-base tracking-tight lowercase text-[#000000] px-4">
                    {item}
                  </span>
                  <span className="text-[#B6B09F] font-bold text-sm" aria-hidden="true">
                    ✦
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
