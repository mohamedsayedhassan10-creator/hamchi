import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, HERO_PILLARS } from '../data/sushiMenu';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section id="top" className="relative border-b border-[#2A2824] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* 2-Column Balanced Split with items-stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-4">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs font-medium tracking-[0.16em] text-[#B5AFA4] mb-5"
              >
                Edomae Sushi &amp; Omakase · San Francisco
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-medium text-[#F3EFE6] leading-[1.04] tracking-tight text-balance mb-6"
                style={{ fontSize: 'clamp(2.5rem, 4.4vw, 4.25rem)' }}
              >
                Seasoned in Silence. Served at Peak.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="text-base text-[#B5AFA4] leading-relaxed max-w-md mb-8"
              >
                Wild-caught Toyosu bluefin, three-year aged red-vinegar rice, and hand-pressed
                nigiri prepared to order for evening courier delivery or our twelve-seat hinoki
                counter.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-5 pt-2"
            >
              <a
                href="#menu"
                className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[44px] bg-[#C84B31] hover:bg-[#D9563B] text-[#F3EFE6] text-sm font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE6]"
              >
                <span>Explore Seasonal Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#reserve"
                className="inline-flex items-center py-2.5 text-sm font-medium text-[#F3EFE6] hover:text-[#C84B31] border-b border-[#3A3731] hover:border-[#C84B31] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C84B31]"
              >
                Book Counter Seat
              </a>
            </motion.div>
          </div>

          {/* Right Dominant Visual Carrier */}
          <motion.div
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative min-h-[320px] sm:min-h-[400px] lg:min-h-[480px] rounded-lg overflow-hidden border border-[#2A2824] bg-[#171614]"
          >
            <motion.div
              initial={{ scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full"
            >
              <ResilientImage
                src={HERO_IMAGE}
                alt="Artisanal Edomae sushi omakase platter on black basalt stone with otoro nigiri, uni, and ikura"
                fallbackTitle="Kuroshio Omakase Assortment"
                className="w-full h-full lg:h-full object-cover object-center"
              />
            </motion.div>

            {/* Measured bottom contrast scrim for caption legibility */}
            <div
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0E0E0D]/90 via-[#0E0E0D]/40 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#E5E0D5]">
              <span>Nightly Omakase Flight · Oma Otoro, Hokkaido Uni &amp; Ikura</span>
              <span className="tabular-nums text-[#B5AFA4]">Prepared at 37°C Shari</span>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Pillar Strip Below Split */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 lg:mt-14 pt-8 border-t border-[#2A2824] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {HERO_PILLARS.map((pillar) => (
            <div key={pillar.index} className="space-y-1">
              <p className="text-xs font-medium text-[#C84B31] tabular-nums">{pillar.index}</p>
              <p className="text-sm font-semibold text-[#F3EFE6]">{pillar.title}</p>
              <p className="text-xs text-[#B5AFA4]">{pillar.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
