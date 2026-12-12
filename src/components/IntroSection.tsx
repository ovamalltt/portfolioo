import { useState } from 'react';
import { motion } from 'motion/react';
import { INTRO_PORTRAIT_IMAGE_PATH } from '../data/portfolioData';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function IntroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="border-b border-[#B6B09F] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Editorial Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="lg:col-span-8"
          >
            <p className="font-mono-tech text-xs tracking-[0.08em] lowercase text-[#000000]/75 mb-5">
              ( hey, i&apos;m akmal )
            </p>

            <h2 className="font-display font-extrabold text-[clamp(1.75rem,3.6vw,3.1rem)] leading-[1.16] tracking-[-0.03em] text-[#000000] text-balance max-w-4xl">
              I bridge{' '}
              <span className="font-editorial italic font-normal tracking-[-0.01em] text-[1.12em] underline decoration-[#B6B09F] decoration-2 underline-offset-8">
                informatics logic
              </span>{' '}
              with sharp visual storytelling — crafting brand identities, high-impact campaigns, and social media
              ecosystems that refuse to blend into the feed.
            </h2>

            <div className="mt-8 pt-6 border-t border-[#B6B09F] flex flex-wrap items-center gap-x-8 gap-y-3 font-mono-tech text-xs text-[#000000]/80">
              <span>West Jakarta &amp; Bekasi, Indonesia</span>
              <span className="text-[#B6B09F]" aria-hidden="true">
                /
              </span>
              <span>Creative Media Bureau Lead</span>
              <span className="text-[#B6B09F]" aria-hidden="true">
                /
              </span>
              <span>Informatics Engineering</span>
            </div>
          </motion.div>

          {/* Right: Editorial Print Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, rotate: 1.5 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="lg:col-span-4 flex justify-start lg:justify-end"
          >
            <figure className="w-full max-w-[320px] bg-[#EAE4D5] border border-[#000000] p-3.5 shadow-[6px_8px_0px_#B6B09F]">
              <div className="aspect-[4/4.5] w-full overflow-hidden border border-[#000000] bg-[#B6B09F]/30">
                {!imgError ? (
                  <img
                    src="/portfolioo/assets/aistudio/PORTOFINALBAHAN_1231c5f4.png"
                    alt="Editorial print portrait of Muhammad Akmal Ramadhan"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#EAE4D5] text-[#000000] font-display font-bold text-xl">
                    akmal.
                  </div>
                )}
              </div>
              <figcaption className="pt-3 flex items-center justify-between gap-2 font-mono-tech text-[11px] tracking-[0.04em] text-[#000000]">
                <span>Institut Teknologi PLN</span>
                <span className="font-bold text-right">Informatics Engineering</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
