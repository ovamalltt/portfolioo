import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { WORK_ITEMS } from '../data/portfolioData';
import { toggleWorkSelection } from '../utils/portfolioLogic';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SelectedWorkSection() {
  const [expandedId, setExpandedId] = useState<string | null>(WORK_ITEMS[0].id);

  return (
    <section id="work" className="border-b border-[#B6B09F] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#B6B09F]"
        >
          <div>
            <p className="font-mono-tech text-xs tracking-[0.08em] lowercase text-[#000000]/75 mb-3">
              ( selected work )
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2.25rem,4.8vw,4rem)] leading-[0.95] tracking-[-0.04em] text-[#000000] lowercase">
              selected work <span className="font-editorial italic font-normal text-[1.06em]">(05)</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-[#000000]/80 max-w-md">
            Campaigns, visual identities, and editorial systems built between 2022 and 2026. Click any row to inspect
            the brief and results.
          </p>
        </motion.div>

        {/* Typography-Driven Editorial Accordion */}
        <div className="divide-y divide-[#B6B09F] border-b border-[#B6B09F]">
          {WORK_ITEMS.map((item) => {
            const isExpanded = expandedId === item.id;
            const panelId = `work-panel-${item.id}`;

            return (
              <div
                key={item.id}
                className={`transition-colors duration-200 ${
                  isExpanded ? 'bg-[#EAE4D5]' : 'bg-transparent hover:bg-[#B6B09F]/20'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() => setExpandedId((prev) => toggleWorkSelection(prev, item.id))}
                  className="w-full text-left px-3 sm:px-6 py-6 sm:py-7 grid grid-cols-12 items-center gap-3 sm:gap-4 cursor-pointer"
                >
                  {/* Index */}
                  <span className="col-span-2 sm:col-span-1 font-mono-tech text-xs sm:text-sm font-bold text-[#000000]/75">
                    {item.index} /
                  </span>

                  {/* Title */}
                  <span className="col-span-8 sm:col-span-5 font-display font-extrabold text-xl sm:text-2xl lg:text-[28px] tracking-[-0.03em] text-[#000000]">
                    {item.title}
                  </span>

                  {/* Category & Period (Desktop) */}
                  <span className="hidden sm:flex sm:col-span-5 items-center justify-end gap-3 font-mono-tech text-xs text-[#000000]/80 text-right">
                    <span>{item.category}</span>
                    <span className="text-[#B6B09F]" aria-hidden="true">
                      ·
                    </span>
                    <span className="whitespace-nowrap">{item.period}</span>
                  </span>

                  {/* Expand Icon */}
                  <span className="col-span-2 sm:col-span-1 flex justify-end">
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#000000] transition-colors ${
                        isExpanded ? 'bg-[#000000] text-[#F2F2F2]' : 'bg-transparent text-[#000000]'
                      }`}
                    >
                      {isExpanded ? (
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </span>
                  </span>

                  {/* Mobile Category / Period line */}
                  <span className="col-span-12 sm:hidden flex items-center gap-2 font-mono-tech text-[11px] text-[#000000]/75 pt-1">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.period}</span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={panelId}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="px-3 sm:px-6 pb-8 pt-2 border-t border-[#B6B09F]/70"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 pt-4">
                        {/* Role & Key Metrics */}
                        <div className="lg:col-span-4 space-y-4">
                          <div>
                            <p className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#000000]/70">
                              Role
                            </p>
                            <p className="font-display font-bold text-base text-[#000000] mt-1">{item.role}</p>
                          </div>

                          <div>
                            <p className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#000000]/70">
                              Key Impact
                            </p>
                            <ul className="mt-1.5 space-y-1 font-mono-tech text-xs font-medium text-[#000000]">
                              {item.highlights.map((highlight) => (
                                <li key={highlight} className="flex items-center gap-2">
                                  <span className="text-[#000000]" aria-hidden="true">
                                    ✦
                                  </span>
                                  <span>{highlight}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Brief & Results */}
                        <div className="lg:col-span-5">
                          <p className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#000000]/70">
                            Brief &amp; Results
                          </p>
                          <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#000000]/90">
                            {item.summary}
                          </p>
                        </div>

                        {/* Deliverables */}
                        <div className="lg:col-span-3">
                          <p className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#000000]/70">
                            Deliverables
                          </p>
                          <ul className="mt-2 space-y-1.5 font-mono-tech text-xs text-[#000000]">
                            {item.deliverables.map((deliverable) => (
                              <li
                                key={deliverable}
                                className="py-1 border-b border-[#B6B09F]/70 last:border-b-0"
                              >
                                {deliverable}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
