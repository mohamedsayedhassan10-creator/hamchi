import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import {
  CRAFT_IMAGE,
  CRAFT_STAGES,
  EDITORIAL_TESTIMONIALS,
} from '../data/sushiMenu';
import { ResilientImage } from './ResilientImage';

export function CraftOmakaseSection() {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const imageContainerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: imageContainerRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const activeStage = CRAFT_STAGES[activeStageIndex];

  return (
    <section id="omakase" className="py-16 lg:py-24 border-b border-[#2A2824]">
      <div id="craft" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Parallax Craftsmanship Photography */}
          <div
            ref={imageContainerRef}
            className="lg:col-span-6 relative min-h-[340px] sm:min-h-[440px] lg:min-h-[540px] rounded-lg overflow-hidden border border-[#2A2824] bg-[#171614]"
          >
            <motion.div
              style={{ y: imageY }}
              className="w-full h-[114%] -mt-[7%]"
            >
              <ResilientImage
                src={CRAFT_IMAGE}
                alt="Head Itamae slicing fresh bluefin tuna akami with a yanagiba blade on hinoki cypress wood"
                fallbackTitle="Itamae Yanagiba Craft"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0E0E0D]/90 via-[#0E0E0D]/35 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-[#E5E0D5]">
              <span>Head Itamae Kenjiro Sato</span>
              <span className="text-[#B5AFA4]">Solid Hinoki Counter</span>
            </div>
          </div>

          {/* Right Column: Interactive 4-Stage Edomae Discipline */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#C84B31] mb-3">
                The Edomae Discipline
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#F3EFE6] leading-tight text-balance mb-4">
                Time, Temperature, and Single-Stroke Precision
              </h2>
              <p className="text-sm sm:text-base text-[#B5AFA4] leading-relaxed mb-8">
                Every evening&apos;s omakase and cedar box follows four unhurried stages—balancing
                dry-aged fish maturation with body-warm red-vinegar shari.
              </p>

              {/* Stage Selector Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {CRAFT_STAGES.map((stage, idx) => {
                  const isActive = idx === activeStageIndex;
                  return (
                    <button
                      key={stage.index}
                      type="button"
                      onClick={() => setActiveStageIndex(idx)}
                      className={`relative text-left p-4 rounded-lg border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C84B31] ${
                        isActive
                          ? 'bg-[#1C1B18] border-[#C84B31]'
                          : 'bg-[#141311] border-[#2A2824] hover:border-[#3E3A33]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span
                          className={`text-xs font-semibold tabular-nums ${
                            isActive ? 'text-[#C84B31]' : 'text-[#8D877D]'
                          }`}
                        >
                          {stage.index}.
                        </span>
                        <span className="text-[11px] text-[#8D877D] tabular-nums">
                          {stage.temperatureOrTime}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-[#F3EFE6] leading-snug">
                        {stage.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Stage Detail Readout */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.index}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 bg-[#171614] border border-[#2A2824] rounded-lg space-y-2"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#C84B31]">
                    {activeStage.subtitle}
                  </span>
                  <span className="text-xs text-[#B5AFA4] tabular-nums">
                    {activeStage.temperatureOrTime}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-[#E5E0D5] leading-relaxed">
                  {activeStage.detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Adjacent Proof: Attributable Culinary Reviews */}
        <div className="mt-14 pt-12 border-t border-[#2A2824] grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {EDITORIAL_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.author}
              className="p-6 bg-[#141311] border border-[#24221E] rounded-lg flex flex-col justify-between gap-4"
            >
              <p className="font-display text-xl text-[#F3EFE6] leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="text-xs text-[#B5AFA4]">
                <span className="font-semibold text-[#F3EFE6]">{item.author}</span>
                <span aria-hidden="true"> · </span>
                <span>{item.role}</span>
                <span aria-hidden="true"> · </span>
                <span>{item.publication}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
