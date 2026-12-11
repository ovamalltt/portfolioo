import { useState } from 'react';
import { motion } from 'motion/react';
import { RECEIPT_ITEMS } from '../data/portfolioData';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ReceiptsSection() {
  const [stampCount, setStampCount] = useState(0);

  return (
    <section id="experience" className="border-b border-[#B6B09F] py-16 sm:py-24 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6"
          >
            <p className="font-mono-tech text-xs tracking-[0.08em] lowercase text-[#000000]/75 mb-4">
              ( impact &amp; receipts )
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[0.98] tracking-[-0.04em] text-[#000000] text-balance">
              I keep the{' '}
              <span className="font-editorial italic font-normal tracking-[-0.01em] text-[1.08em]">receipts.</span>
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#000000]/80 max-w-xl">
              Four years of campus leadership, brand refreshes, and viral event campaigns. Here&apos;s the proof —
              itemised, totalled, and printed on warm paper.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 max-w-md pt-6 border-t border-[#B6B09F]">
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#000000]/70">
                  Peak Campaign Reach
                </p>
                <p className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#000000] mt-1">
                  2.3M+
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#000000]/70">
                  Assets Delivered
                </p>
                <p className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#000000] mt-1">
                  60+ / 30d
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Thermal Receipt */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: -22, rotate: -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: -1 }}
              viewport={{ once: true, amount: 0.25 }}
              whileHover={{ rotate: 0, y: -4 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="w-full max-w-[360px] mx-auto lg:mx-0 -rotate-1 drop-shadow-[0_14px_24px_rgba(0,0,0,0.09)]"
            >
              <div className="receipt-edge-top w-full" aria-hidden="true" />

              <div className="bg-[#EAE4D5] px-5 sm:px-6 py-6 border-x border-[#B6B09F] font-mono-tech text-[#000000] relative">
                {/* Receipt Header */}
                <div className="text-center pb-4 border-b border-dashed border-[#000000]/45">
                  <p className="text-sm font-bold tracking-[0.16em] uppercase">AKMAL STUDIO &amp; LAB</p>
                  <p className="text-[11px] tracking-[0.06em] mt-1 text-[#000000]/80 uppercase">
                    west jakarta · bekasi · id
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-2 text-[10px] sm:text-[11px] text-[#000000]/75">
                    <span>ORDER #2026-AR</span>
                    <span>INFORMATICS ENG.</span>
                  </div>
                </div>

                {/* Line Items */}
                <ul className="py-4 space-y-2.5 border-b border-dashed border-[#000000]/45 text-[11px] sm:text-xs">
                  {RECEIPT_ITEMS.map((item) => (
                    <li key={item.label} className="flex items-baseline justify-between gap-2 min-w-0">
                      <span className="truncate font-medium">{item.label}</span>
                      <span
                        className="flex-1 min-w-[10px] border-b border-dotted border-[#000000]/45"
                        aria-hidden="true"
                      />
                      <span className="font-bold whitespace-nowrap shrink-0">{item.value}</span>
                    </li>
                  ))}
                </ul>

                {/* Totals */}
                <div className="py-4 space-y-2 border-b border-dashed border-[#000000]/45 text-[11px] sm:text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#000000]/80 uppercase">subtotal</span>
                    <span className="font-medium uppercase">6 major roles</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-bold pt-1">
                    <span>TOTAL</span>
                    <span className="whitespace-nowrap">2.3M+ ORGANIC REACH</span>
                  </div>
                </div>

                {/* Footer Copy + Monochrome Barcode + Overlapping Angled Stamp */}
                <div className="pt-5 pb-1">
                  <p className="text-[10px] sm:text-[11px] tracking-[0.08em] uppercase text-center text-[#000000]/85 mb-4">
                    THANK YOU FOR KEEPING IT SHARP ✦
                  </p>

                  <div className="relative flex items-center justify-center">
                    <svg
                      viewBox="0 0 260 36"
                      className="w-full h-9 text-[#000000]"
                      aria-hidden="true"
                    >
                      <rect x="0" y="0" width="5" height="36" fill="currentColor" />
                      <rect x="8" y="0" width="2" height="36" fill="currentColor" />
                      <rect x="13" y="0" width="6" height="36" fill="currentColor" />
                      <rect x="23" y="0" width="3" height="36" fill="currentColor" />
                      <rect x="30" y="0" width="2" height="36" fill="currentColor" />
                      <rect x="36" y="0" width="8" height="36" fill="currentColor" />
                      <rect x="48" y="0" width="2" height="36" fill="currentColor" />
                      <rect x="54" y="0" width="5" height="36" fill="currentColor" />
                      <rect x="63" y="0" width="3" height="36" fill="currentColor" />
                      <rect x="70" y="0" width="2" height="36" fill="currentColor" />
                      <rect x="76" y="0" width="7" height="36" fill="currentColor" />
                      <rect x="87" y="0" width="2" height="36" fill="currentColor" />
                      <rect x="93" y="0" width="5" height="36" fill="currentColor" />
                      <rect x="102" y="0" width="3" height="36" fill="currentColor" />
                      <rect x="109" y="0" width="7" height="36" fill="currentColor" />
                      <rect x="120" y="0" width="2" height="36" fill="currentColor" />
                      <rect x="126" y="0" width="5" height="36" fill="currentColor" />
                      <rect x="135" y="0" width="2" height="36" fill="currentColor" />
                      <rect x="141" y="0" width="7" height="36" fill="currentColor" />
                      <rect x="152" y="0" width="3" height="36" fill="currentColor" />
                      <rect x="159" y="0" width="2" height="36" fill="currentColor" />
                      <rect x="165" y="0" width="6" height="36" fill="currentColor" />
                      <rect x="175" y="0" width="3" height="36" fill="currentColor" />
                      <rect x="182" y="0" width="2" height="36" fill="currentColor" />
                      <rect x="188" y="0" width="8" height="36" fill="currentColor" />
                      <rect x="200" y="0" width="3" height="36" fill="currentColor" />
                      <rect x="207" y="0" width="2" height="36" fill="currentColor" />
                      <rect x="213" y="0" width="6" height="36" fill="currentColor" />
                      <rect x="223" y="0" width="3" height="36" fill="currentColor" />
                      <rect x="230" y="0" width="5" height="36" fill="currentColor" />
                      <rect x="239" y="0" width="2" height="36" fill="currentColor" />
                      <rect x="245" y="0" width="7" height="36" fill="currentColor" />
                      <rect x="255" y="0" width="5" height="36" fill="currentColor" />
                    </svg>

                    <motion.button
                      type="button"
                      onClick={() => setStampCount((c) => c + 1)}
                      animate={{
                        rotate: stampCount % 2 === 0 ? -7 : 4,
                        scale: [1, 1.07, 1],
                      }}
                      transition={{ duration: 0.2 }}
                      aria-label="Verified impact stamp"
                      className="absolute right-1 -top-2 border-2 border-[#000000] px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] uppercase bg-[#EAE4D5]/95 text-[#000000] hover:bg-[#000000] hover:text-[#EAE4D5] transition-colors cursor-pointer rounded-sm shadow-[2px_2px_0px_#000000]"
                    >
                      VERIFIED ✦
                    </motion.button>
                  </div>
                </div>
              </div>

              <div className="receipt-edge-bottom w-full" aria-hidden="true" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
