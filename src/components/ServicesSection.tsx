import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICE_ITEMS, type ServiceItem } from '../data/portfolioData';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ServicesSectionProps {
  onInquireCapability: (topic: string) => void;
}

const SURFACE_STYLES: Record<
  ServiceItem['surface'],
  {
    card: string;
    tab: string;
    muted: string;
    divider: string;
    badge: string;
    stampBg: string;
    stampFg: string;
    ctaButton: string;
  }
> = {
  sand: {
    card: 'bg-[#EAE4D5] text-[#000000] border-[1.5px] border-[#000000]',
    tab: 'bg-[#EAE4D5] text-[#000000] border-[1.5px] border-[#000000]',
    muted: 'text-[#000000]/75',
    divider: 'border-[#B6B09F]',
    badge: 'border border-[#000000]/35 bg-[#F2F2F2] text-[#000000]',
    stampBg: '#000000',
    stampFg: '#EAE4D5',
    ctaButton: 'bg-[#000000] text-[#F2F2F2] hover:bg-[#000000]/80',
  },
  offwhite: {
    card: 'bg-[#F2F2F2] text-[#000000] border-[1.5px] border-[#000000]',
    tab: 'bg-[#F2F2F2] text-[#000000] border-[1.5px] border-[#000000]',
    muted: 'text-[#000000]/75',
    divider: 'border-[#B6B09F]',
    badge: 'border border-[#000000]/35 bg-[#EAE4D5] text-[#000000]',
    stampBg: '#000000',
    stampFg: '#F2F2F2',
    ctaButton: 'bg-[#000000] text-[#F2F2F2] hover:bg-[#000000]/80',
  },
  taupe: {
    card: 'bg-[#B6B09F] text-[#000000] border-[1.5px] border-[#000000]',
    tab: 'bg-[#B6B09F] text-[#000000] border-[1.5px] border-[#000000]',
    muted: 'text-[#000000]/80',
    divider: 'border-[#000000]/25',
    badge: 'border border-[#000000] bg-[#EAE4D5] text-[#000000]',
    stampBg: '#000000',
    stampFg: '#F2F2F2',
    ctaButton: 'bg-[#000000] text-[#F2F2F2] hover:bg-[#000000]/80',
  },
  black: {
    card: 'bg-[#000000] text-[#F2F2F2] border-[1.5px] border-[#000000] ring-1 ring-[#B6B09F]/45',
    tab: 'bg-[#000000] text-[#F2F2F2] border-[1.5px] border-[#B6B09F]/55',
    muted: 'text-[#EAE4D5]/80',
    divider: 'border-[#B6B09F]/35',
    badge: 'border border-[#B6B09F]/60 bg-[#1A1A1A] text-[#EAE4D5]',
    stampBg: '#EAE4D5',
    stampFg: '#000000',
    ctaButton: 'bg-[#EAE4D5] text-[#000000] hover:bg-[#F2F2F2]',
  },
};

const TAB_OFFSETS = [
  'ml-3 sm:ml-8',
  'ml-[19%] sm:ml-[22%]',
  'ml-[37%] sm:ml-[40%]',
  'ml-[55%] sm:ml-[58%]',
  'ml-[73%] sm:ml-[74%]',
];

const STICKY_TOP_OFFSETS = [88, 122, 156, 190, 224];
const STACK_SCALES = ['scale-[0.96]', 'scale-[0.97]', 'scale-[0.98]', 'scale-[0.99]', 'scale-100'];

function RotatingStamp({
  index,
  bg,
  fg,
}: {
  index: string;
  bg: string;
  fg: string;
}) {
  const pathId = `stamp-circle-${index}`;

  return (
    <div className="relative w-14 h-14 sm:w-20 sm:h-20 shrink-0 select-none" aria-hidden="true">
      <div
        className="w-full h-full rounded-full flex items-center justify-center"
        style={{ backgroundColor: bg, color: fg }}
      >
        <motion.svg
          viewBox="0 0 120 120"
          className="w-full h-full"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
        >
          <defs>
            <path
              id={pathId}
              d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
            />
          </defs>
          <text
            fill="currentColor"
            fontSize="7.2"
            fontWeight="700"
            letterSpacing="1.1"
            className="font-mono-tech uppercase"
          >
            <textPath href={`#${pathId}`} startOffset="0%">
              {`AKMAL STUDIO ✦ CAPABILITY ${index} ✦ MADE SHARP ✦`}
            </textPath>
          </text>
        </motion.svg>

        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          className="absolute w-3.5 h-3.5 sm:w-4.5 sm:h-4.5"
        >
          <path
            d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </div>
  );
}

export function ServicesSection({ onInquireCapability }: ServicesSectionProps) {
  return (
    <section id="services" className="border-b border-[#B6B09F] py-16 sm:py-24 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="mb-12 sm:mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div>
            <p className="font-mono-tech text-xs tracking-[0.08em] lowercase text-[#000000]/75 mb-3">
              ( capabilities )
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2.1rem,4.5vw,3.6rem)] leading-[0.98] tracking-[-0.04em] text-[#000000] text-balance max-w-3xl">
              Five ways to{' '}
              <span className="font-editorial italic font-normal tracking-[-0.01em] text-[1.08em]">
                elevate
              </span>{' '}
              your brand.
            </h2>
          </div>

          <p className="font-mono-tech text-xs uppercase tracking-[0.08em] text-[#000000]/75">
            scroll to stack folders · 01 — 05
          </p>
        </motion.div>

        {/* Sticky Stacking Folder Cards with generous scroll pacing */}
        <div className="relative pb-6">
          {SERVICE_ITEMS.map((service, idx) => {
            const theme = SURFACE_STYLES[service.surface];
            const topOffset = STICKY_TOP_OFFSETS[idx] ?? 88;
            const tabOffset = TAB_OFFSETS[idx] ?? 'ml-3';
            const stackScale = STACK_SCALES[idx] ?? 'scale-100';
            const isLast = idx === SERVICE_ITEMS.length - 1;

            return (
              <div
                key={service.index}
                className={`sticky origin-top ${stackScale} ${isLast ? 'mb-0' : 'mb-[45vh] sm:mb-[55vh]'}`}
                style={{
                  top: `${topOffset}px`,
                  zIndex: idx + 1,
                }}
              >
                {/* Compact Mobile Tab (`01`..`05`) / Desktop Tab (`01 visual`..`05 data`) */}
                <div
                  className={`inline-flex items-center px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-t-2xl border-b-0 relative z-10 -mb-[1.5px] ${tabOffset} ${theme.tab}`}
                >
                  <span className="md:hidden font-mono-tech text-xs font-bold tracking-[0.06em] whitespace-nowrap">
                    {service.index}
                  </span>
                  <span className="hidden md:inline font-mono-tech text-xs font-bold tracking-[0.06em] lowercase whitespace-nowrap">
                    {service.tabLabel}
                  </span>
                </div>

                {/* Folder Card Body */}
                <article
                  className={`rounded-3xl p-5 sm:p-9 lg:p-11 shadow-[0_14px_34px_rgba(0,0,0,0.08)] ${theme.card}`}
                >
                  {/* Top Header Row with Top-Right Rotating Stamp */}
                  <div className="flex items-start justify-between gap-4 mb-5 sm:mb-7">
                    <div>
                      <div className={`flex items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] ${theme.muted}`}>
                        <span>● CAPABILITY {service.index}</span>
                        <span aria-hidden="true">/</span>
                        <span>05</span>
                      </div>
                      <h3 className="mt-3 font-display font-extrabold text-[clamp(1.85rem,4vw,3.35rem)] leading-[0.98] tracking-[-0.04em]">
                        {service.titleLead}{' '}
                        <span className="font-editorial italic font-normal tracking-[-0.01em] text-[1.08em]">
                          {service.titleAccent}
                        </span>
                      </h3>
                    </div>

                    <RotatingStamp index={service.index} bg={theme.stampBg} fg={theme.stampFg} />
                  </div>

                  {/* Body Split */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                    <div className="lg:col-span-7">
                      <p className={`font-editorial italic text-xl sm:text-[26px] leading-snug ${theme.muted}`}>
                        {service.tagline}
                      </p>

                      <p className={`mt-3 sm:mt-4 text-sm sm:text-base leading-relaxed max-w-xl ${theme.muted}`}>
                        {service.description}
                      </p>
                    </div>

                    <div className={`lg:col-span-5 lg:border-l lg:pl-8 pt-4 lg:pt-0 border-t lg:border-t-0 ${theme.divider}`}>
                      <p className={`font-mono-tech text-[11px] uppercase tracking-[0.12em] mb-3 ${theme.muted}`}>
                        Deliverables &amp; Outcomes
                      </p>
                      <ul className="space-y-2.5 font-mono-tech text-xs sm:text-[13px]">
                        {service.outcomes.map((outcome, itemIdx) => (
                          <li
                            key={outcome}
                            className={`flex items-baseline justify-between gap-3 pb-2 border-b last:border-b-0 last:pb-0 ${theme.divider}`}
                          >
                            <span className="flex items-center gap-2.5">
                              <span className={`font-bold ${theme.muted}`}>0{itemIdx + 1}</span>
                              <span>{outcome}</span>
                            </span>
                            <span aria-hidden="true">✦</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Bottom Footer Bar: Toolkit Tags + Circular Inquiry Arrow Button */}
                  <div className={`mt-6 sm:mt-8 pt-5 border-t flex items-center justify-between gap-4 ${theme.divider}`}>
                    <div className="flex flex-wrap items-center gap-2">
                      {service.tools.map((tool) => (
                        <span
                          key={tool}
                          className={`px-3 py-1 rounded-full font-mono-tech text-[11px] font-medium whitespace-nowrap ${theme.badge}`}
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onInquireCapability(service.contactTopic)}
                      aria-label={`Inquire about ${service.title}`}
                      className={`inline-flex items-center justify-center w-11 h-11 rounded-full shrink-0 transition-transform hover:scale-105 cursor-pointer ${theme.ctaButton}`}
                    >
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
