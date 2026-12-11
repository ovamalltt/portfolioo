import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { CREDENTIAL_CARDS, type CredentialCard } from '../data/portfolioData';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const CARD_POSITION_CLASSES = [
  'md:col-start-1 md:row-start-1 md:translate-y-2',
  'md:col-start-2 md:row-start-1 md:-translate-y-2',
  'md:col-start-1 md:row-start-2 md:-translate-y-1',
  'md:col-start-2 md:row-start-2 md:translate-y-3',
];

const SURFACE_THEME: Record<
  CredentialCard['surface'],
  { card: string; divider: string; muted: string }
> = {
  sand: {
    card: 'bg-[#EAE4D5] text-[#000000] border-[1.5px] border-[#000000] shadow-[6px_8px_0px_#B6B09F]',
    divider: 'border-[#B6B09F]',
    muted: 'text-[#000000]/75',
  },
  offwhite: {
    card: 'bg-[#F2F2F2] text-[#000000] border-[1.5px] border-[#000000] shadow-[6px_8px_0px_#B6B09F]',
    divider: 'border-[#B6B09F]',
    muted: 'text-[#000000]/75',
  },
  black: {
    card: 'bg-[#000000] text-[#EAE4D5] border-[1.5px] border-[#000000] ring-1 ring-[#B6B09F]/40 shadow-[6px_8px_0px_#B6B09F]',
    divider: 'border-[#B6B09F]/35',
    muted: 'text-[#EAE4D5]/80',
  },
};

export function CredentialsDeckSection() {
  const boardRef = useRef<HTMLDivElement>(null);
  const [resetCount, setResetCount] = useState(0);

  return (
    <section id="credentials" className="border-b border-[#B6B09F] py-16 sm:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12"
        >
          <div>
            <p className="font-mono-tech text-xs tracking-[0.08em] uppercase text-[#000000]/75 mb-2">
              ( CREDENTIALS &amp; OVMLT )
            </p>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#000000]">
              ( DRAG THE CARDS AROUND ✦ )
            </p>
          </div>

          <button
            type="button"
            onClick={() => setResetCount((c) => c + 1)}
            className="self-start sm:self-auto inline-flex items-center gap-2 rounded-full border border-[#000000] bg-[#EAE4D5] text-[#000000] px-4 py-2 font-mono-tech text-[11px] font-bold uppercase tracking-wider hover:bg-[#000000] hover:text-[#F2F2F2] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset cards</span>
          </button>
        </motion.div>

        {/* Interactive Draggable Playground */}
        <div
          ref={boardRef}
          className="relative rounded-3xl border border-[#B6B09F] bg-[#EAE4D5]/30 p-5 sm:p-10 lg:p-14 min-h-[560px] flex items-center justify-center overflow-hidden"
        >
          {/* Giant Background Watermark Word */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 flex items-center justify-center z-0"
          >
            <span className="font-display font-extrabold text-[clamp(6.5rem,26vw,17rem)] leading-none tracking-[-0.05em] text-[#B6B09F]/35 lowercase">
              wins
            </span>
          </div>

          {/* 4 Draggable Typographic Cards */}
          <div
            key={resetCount}
            className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 w-full max-w-4xl"
          >
            {CREDENTIAL_CARDS.map((card, idx) => {
              const theme = SURFACE_THEME[card.surface];
              const posClass = CARD_POSITION_CLASSES[idx] ?? '';

              return (
                <motion.article
                  key={card.id}
                  drag
                  dragConstraints={boardRef}
                  dragElastic={0.28}
                  initial={{ rotate: card.rotate, opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ scale: 1.02, rotate: 0, zIndex: 25 }}
                  whileDrag={{ scale: 1.04, zIndex: 40, cursor: 'grabbing' }}
                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                  className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[200px] cursor-grab active:cursor-grabbing select-none ${theme.card} ${posClass}`}
                >
                  <div>
                    <div className={`flex items-center justify-between gap-2 pb-3 border-b ${theme.divider}`}>
                      <span className={`font-mono-tech text-[11px] font-bold tracking-[0.12em] uppercase ${theme.muted}`}>
                        CARD {card.index}
                      </span>
                      <span className={`font-mono-tech text-[10px] uppercase tracking-wider ${theme.muted}`}>
                        DRAG ✦
                      </span>
                    </div>

                    <h3 className="mt-4 font-display font-extrabold text-xl sm:text-2xl tracking-[-0.02em]">
                      {card.title}
                    </h3>

                    <p className={`mt-2.5 text-sm leading-relaxed ${theme.muted}`}>
                      {card.body}
                    </p>
                  </div>

                  <div className={`mt-5 pt-3 border-t font-mono-tech text-[11px] uppercase tracking-[0.06em] ${theme.divider} ${theme.muted}`}>
                    {card.meta}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
