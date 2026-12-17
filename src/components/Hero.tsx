import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Play, X, Sparkles, MapPin } from "lucide-react";
import { RESTAURANT_INFO } from "../data/restaurantData";

interface HeroProps {
  onExploreMenu: () => void;
  onReserveClick: () => void;
}

export function Hero({ onExploreMenu, onReserveClick }: HeroProps) {
  const [storyModalOpen, setStoryModalOpen] = useState(false);

  const scrollToStory = () => {
    setStoryModalOpen(false);
    const section = document.getElementById("story");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-[640px] sm:min-h-[700px] lg:min-h-[88vh] flex items-center overflow-hidden bg-[#120C08]"
    >
      {/* Background Warm Evening Restaurant Interior Photograph */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2200&q=95"
          alt="La Terrazza Café & Restaurant Interior Ambience"
          className="w-full h-full object-cover object-center scale-[1.02]"
        />
        {/* Warm directional dark vignette matching reference banner lighting */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(12,8,6,0.94) 0%, rgba(18,12,8,0.82) 38%, rgba(22,15,10,0.38) 68%, rgba(14,10,7,0.28) 100%)",
          }}
        />
        {/* Subtle top & bottom warm ambient vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,7,5,0.62) 0%, rgba(10,7,5,0) 26%, rgba(10,7,5,0.35) 100%)",
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1400px] mx-auto w-full px-5 sm:px-8 lg:px-12 pt-28 pb-24 sm:pt-32 sm:pb-28 lg:pt-36 lg:pb-32 flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
        {/* LEFT COLUMN: Editorial Hero Stack */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="max-w-xl"
        >
          {/* WELCOME TO + thin gold horizontal line */}
          <div className="flex items-center gap-4 mb-3 sm:mb-4">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.38em] text-[#D9AD63] font-medium">
              WELCOME TO
            </span>
            <span className="h-[1px] w-14 sm:w-20 bg-[#D9AD63]/75" />
          </div>

          {/* Main Heading: La Terrazza */}
          <h1 className="font-serif-luxury text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] text-[#FFFDF9] font-normal leading-[1.02] tracking-tight">
            La Terrazza
          </h1>

          {/* Secondary Heading: Café & Restaurant (Gold Italic Serif) */}
          <p className="font-serif-luxury italic text-3xl sm:text-4xl lg:text-5xl xl:text-[3.35rem] text-[#E6B86A] font-normal leading-[1.12] mt-1">
            Café &amp; Restaurant
          </p>

          {/* Tagline: DINE • RELAX • ENJOY */}
          <div className="text-[11px] sm:text-xs uppercase tracking-[0.36em] text-[#D9AD63] font-medium mt-6 mb-3">
            DINE &nbsp;•&nbsp; RELAX &nbsp;•&nbsp; ENJOY
          </div>

          {/* Supporting Description */}
          <p className="text-[#EAE1D3]/90 font-light text-sm sm:text-[15px] leading-relaxed max-w-md mb-7 sm:mb-8">
            An elevated dining experience overlooking Islamabad, where elegance meets flavor.
          </p>

          {/* Primary Gold Pill CTA + Mobile Watch Story */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onExploreMenu}
              className="group inline-flex items-center gap-3.5 rounded-full bg-gradient-to-r from-[#F6DCAA] via-[#DFB062] to-[#C68F3C] text-[#22160D] font-semibold text-xs sm:text-sm px-6 sm:px-7 py-3 sm:py-3.5 shadow-[0_10px_28px_rgba(223,176,98,0.35)] hover:brightness-105 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Explore Our Menu</span>
              <span className="w-6 h-6 rounded-full bg-[#22160D] text-[#F6DCAA] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight size={13} />
              </span>
            </button>

            {/* Mobile Watch Our Story compact button */}
            <button
              onClick={() => setStoryModalOpen(true)}
              className="md:hidden inline-flex items-center gap-2.5 text-xs text-[#FFF9EE] font-medium py-2 px-3 rounded-full border border-[#E6B86A]/65 bg-[#1B130D]/55 backdrop-blur-sm"
            >
              <Play size={13} className="text-[#E6B86A] fill-[#E6B86A]" />
              <span>Watch Our Story</span>
            </button>
          </div>

          {/* Scroll Down Indicator */}
          <a
            href="#story"
            className="hidden sm:inline-flex items-center gap-2.5 text-xs text-[#E8DFD1]/85 hover:text-[#E6B86A] transition-colors mt-7"
          >
            <span className="w-4 h-6 rounded-full border border-[#E8DFD1]/70 flex justify-center pt-1">
              <motion.span
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                className="w-1 h-1.5 rounded-full bg-[#E6B86A]"
              />
            </span>
            <span className="tracking-wide">Scroll Down</span>
          </a>
        </motion.div>

        {/* RIGHT COLUMN: Watch Our Story Play Trigger (Desktop & Tablet) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden md:flex flex-col items-center justify-center pr-2 lg:pr-10"
        >
          <button
            onClick={() => setStoryModalOpen(true)}
            className="group flex flex-col items-center focus:outline-none cursor-pointer"
            aria-label="Watch Our Story"
          >
            <span className="w-16 h-16 lg:w-[74px] lg:h-[74px] rounded-full border-2 border-[#E6B86A]/85 bg-[#18110C]/45 backdrop-blur-sm flex items-center justify-center shadow-[0_0_28px_rgba(230,184,106,0.32)] group-hover:scale-105 group-hover:border-[#F7DCAA] transition-all duration-300">
              <Play
                size={24}
                className="text-[#F5D69B] fill-[#F5D69B] ml-1 group-hover:scale-110 transition-transform"
              />
            </span>
            <span className="text-xs lg:text-[13px] text-[#FFFDF9] font-medium tracking-wide mt-3 drop-shadow">
              Watch Our Story
            </span>
          </button>
        </motion.div>
      </div>

      {/* Bottom Sweeping Warm-Ivory Wave with Luminous Gold Rim matching screenshot */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="w-full h-12 sm:h-16 md:h-20 lg:h-24 block"
        >
          <defs>
            <linearGradient id="goldWaveRim" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F5D99E" />
              <stop offset="35%" stopColor="#E6B86A" />
              <stop offset="70%" stopColor="#FFF0CA" />
              <stop offset="100%" stopColor="#D6A656" />
            </linearGradient>
            <filter id="goldGlow" x="-10%" y="-40%" width="120%" height="180%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Warm Ivory fill below the curve */}
          <path
            d="M0,78 C240,18 520,42 780,82 C1040,118 1260,104 1440,56 L1440,110 L0,110 Z"
            fill="#F7F2E9"
          />
          {/* Luminous Champagne Gold curve rim */}
          <path
            d="M0,78 C240,18 520,42 780,82 C1040,118 1260,104 1440,56"
            fill="none"
            stroke="url(#goldWaveRim)"
            strokeWidth="3"
            filter="url(#goldGlow)"
          />
        </svg>
      </div>

      {/* Watch Our Story Showcase Modal */}
      <AnimatePresence>
        {storyModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setStoryModalOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              className="relative z-10 max-w-2xl w-full bg-[#1C140E] text-[#F7F2E9] border border-[#D6A656]/40 shadow-2xl overflow-hidden"
            >
              <button
                onClick={() => setStoryModalOpen(false)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/40 text-white hover:bg-[#D6A656] hover:text-[#1C140E] transition-colors"
                aria-label="Close story modal"
              >
                <X size={20} />
              </button>

              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1400&q=90"
                  alt="La Terrazza Dining Experience"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C140E] via-transparent to-black/30" />
                <div className="absolute bottom-4 left-6 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#E6B86A]">
                  <MapPin size={14} />
                  <span>The Centaurus Mall · Islamabad</span>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#E6B86A] mb-2">
                  <Sparkles size={14} />
                  <span>Our Culinary Story</span>
                </div>
                <h3 className="font-serif-luxury text-3xl text-white mb-3">
                  An Elevated Dining Experience
                </h3>
                <p className="text-sm text-[#E9DDCB]/85 leading-relaxed mb-6">
                  Perched on the third floor of {RESTAURANT_INFO.address}, La Terrazza brings together prime dry-aged steaks, sun-kissed Mediterranean specialties, Pan-Asian craft, and artisan coffee roastery in a warm, sophisticated skyline setting.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={scrollToStory}
                    className="rounded-full bg-gradient-to-r from-[#F6DCAA] via-[#DFB062] to-[#C68F3C] text-[#22160D] text-xs uppercase tracking-[0.18em] font-semibold px-6 py-3"
                  >
                    Read Full Heritage
                  </button>
                  <button
                    onClick={() => {
                      setStoryModalOpen(false);
                      onReserveClick();
                    }}
                    className="rounded-full border border-[#D6A656]/70 text-[#FFF9EE] hover:bg-[#D6A656]/20 text-xs uppercase tracking-[0.18em] font-medium px-6 py-3 transition-colors"
                  >
                    Reserve a Table
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
