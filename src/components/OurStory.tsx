import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";

interface LeafSpec {
  x: number;
  y: number;
  rot: number;
  scale: number;
  ghost?: boolean;
}

export function OurStory() {
  const [showHeritageDetails, setShowHeritageDetails] = useState(false);

  const leaves: LeafSpec[] = [
    // Soft ghosted background leaves
    { x: 16, y: 105, rot: -55, scale: 1.05, ghost: true },
    { x: 34, y: 152, rot: -14, scale: 1.12, ghost: true },
    { x: 24, y: 200, rot: -48, scale: 1.0, ghost: true },
    { x: 12, y: 310, rot: 32, scale: 0.95, ghost: true },

    // Upper branch leaves
    { x: 76, y: 60, rot: -66, scale: 0.96 },
    { x: 96, y: 68, rot: -32, scale: 1.0 },
    { x: 52, y: 90, rot: -74, scale: 1.05 },
    { x: 86, y: 102, rot: -12, scale: 1.1 },
    { x: 28, y: 122, rot: -78, scale: 1.12 },
    { x: 72, y: 128, rot: -6, scale: 1.14 },
    { x: 20, y: 165, rot: -64, scale: 1.1 },

    // Lower main branch leaves
    { x: 46, y: 178, rot: -52, scale: 1.18 },
    { x: 78, y: 184, rot: -18, scale: 1.22 },
    { x: 24, y: 210, rot: -68, scale: 1.14 },
    { x: 64, y: 216, rot: 14, scale: 1.16 },
    { x: 40, y: 250, rot: -8, scale: 1.25 },
    { x: 14, y: 262, rot: -58, scale: 1.05 },
    { x: 26, y: 294, rot: 22, scale: 1.18 },
    { x: 18, y: 328, rot: 38, scale: 1.05 },
  ];

  return (
    <section
      id="story"
      className="relative overflow-hidden text-[#21150C] scroll-mt-20"
      style={{
        background:
          "linear-gradient(90deg, #F3D9B8 0%, #FBEBD7 44%, #F8E2C6 74%, #F1D3AE 100%)",
      }}
    >
      {/* Top Sweeping Metallic Champagne-Gold Wave (high arch over left photo, low dip over right text) */}
      <div className="pointer-events-none relative z-20 w-full overflow-hidden leading-none bg-transparent -mb-4 sm:-mb-6">
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="w-full h-12 sm:h-16 md:h-20 block"
        >
          <defs>
            <linearGradient id="storyTopRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFF7DC" />
              <stop offset="12%" stopColor="#D79E49" />
              <stop offset="38%" stopColor="#FCE7B2" />
              <stop offset="68%" stopColor="#C88B36" />
              <stop offset="88%" stopColor="#FFF5D4" />
              <stop offset="100%" stopColor="#D39842" />
            </linearGradient>
            <filter id="ribbonGlowTop" x="-5%" y="-50%" width="110%" height="200%">
              <feGaussianBlur stdDeviation="2.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Above the wave matches BrandMarquee (#F7F2E9) */}
          <path
            d="M0,0 L1440,0 L1440,34 C1260,82 1020,86 720,42 C420,-4 190,10 0,62 Z"
            fill="#F7F2E9"
          />
          {/* Rich metallic 3D champagne-gold ribbon */}
          <path
            d="M0,58 C190,6 420,-8 720,38 C1020,82 1260,78 1440,30 L1440,39 C1260,87 1020,91 720,47 C420,1 190,15 0,67 Z"
            fill="url(#storyTopRibbon)"
            filter="url(#ribbonGlowTop)"
          />
          {/* Bright specular gold highlight thread */}
          <path
            d="M0,62 C190,10 420,-4 720,42 C1020,86 1260,82 1440,34"
            fill="none"
            stroke="#FFF9E6"
            strokeWidth="1.5"
            opacity="0.92"
          />
        </svg>
      </div>

      {/* Left Edge Watercolor Botanical Leaves with Detailed Vein Markings */}
      <div className="pointer-events-none absolute -left-2 sm:left-0 top-6 bottom-2 w-24 sm:w-32 lg:w-36 z-10 overflow-hidden">
        <svg viewBox="0 0 155 370" fill="none" className="w-full h-full">
          <defs>
            <linearGradient id="leafUpperHalf" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6B4622" />
              <stop offset="65%" stopColor="#4F3115" />
              <stop offset="100%" stopColor="#8B6239" />
            </linearGradient>
            <linearGradient id="leafLowerHalf" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C89E6E" />
              <stop offset="60%" stopColor="#9A6F44" />
              <stop offset="100%" stopColor="#6E4925" />
            </linearGradient>
          </defs>

          <path
            d="M-6 310 C18 250 42 162 112 76"
            stroke="#5D3B1D"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.82"
          />
          <path
            d="M-4 345 C22 288 48 228 96 184"
            stroke="#5D3B1D"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.85"
          />

          {leaves.map((leaf, i) => (
            <g
              key={i}
              transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.rot}) scale(${leaf.scale})`}
              opacity={leaf.ghost ? 0.28 : 0.94}
            >
              <line x1="-5" y1="0" x2="1" y2="0" stroke="#4D2F15" strokeWidth="1" />
              <path d="M0,0 C11,-11 28,-9 42,0 L0,0 Z" fill="url(#leafUpperHalf)" />
              <path d="M0,0 L42,0 C28,9 11,11 0,0 Z" fill="url(#leafLowerHalf)" />
              <path
                d="M0,0 C11,-11 28,-9 42,0 C28,9 11,11 0,0 Z"
                stroke="#432811"
                strokeWidth="0.65"
                strokeOpacity="0.65"
              />
              <path d="M1,0 Q20,-0.8 40,0" stroke="#3A220D" strokeWidth="0.9" strokeOpacity="0.85" />
              {!leaf.ghost && (
                <g stroke="#3A220D" strokeWidth="0.55" strokeOpacity="0.6" strokeLinecap="round">
                  <path d="M9,0 Q14,-4 19,-6" />
                  <path d="M16,0 Q21,-4 26,-5" />
                  <path d="M24,0 Q28,-3 32,-3.5" />
                  <path d="M9,0 Q14,4 19,6" />
                  <path d="M16,0 Q21,4 26,5" />
                  <path d="M24,0 Q28,3 32,3.5" />
                </g>
              )}
            </g>
          ))}
        </svg>
      </div>

      {/* Right Side Real La Terrazza Building Photo (confined strictly to far right 34%, sepia parchment blend so center text stays clean) */}
      <div
        className="pointer-events-none absolute right-0 top-4 bottom-4 w-[35%] xl:w-[34%] max-w-[500px] hidden lg:block z-0 overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to left, rgba(0,0,0,0.92) 38%, rgba(0,0,0,0.45) 72%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "linear-gradient(to left, rgba(0,0,0,0.92) 38%, rgba(0,0,0,0.45) 72%, rgba(0,0,0,0) 100%)",
        }}
      >
        <img
          src="/assets/aistudio/Screenshot_2026-12-17_092538_a92323a8.png"
          alt="La Terrazza Restaurant Exterior at Sunset"
          className="w-full h-full object-cover object-right mix-blend-multiply opacity-70"
          style={{
            filter: "sepia(0.82) brightness(1.08) contrast(0.96) saturate(1.05)",
          }}
        />
      </div>

      {/* Compact Tight Content Grid — bottom transitions smoothly into gold wave */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pt-3 pb-5 sm:pt-4 sm:pb-6 lg:pt-4 lg:pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* LEFT: Broad Elliptical Arched Dining Hall Photo sitting tightly inside the waves */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-6 flex justify-center lg:justify-start pl-4 sm:pl-10 lg:pl-14"
          >
            <div
              className="w-full max-w-[580px] h-[220px] sm:h-[260px] lg:h-[290px] overflow-hidden shadow-[0_14px_38px_rgba(89,72,61,0.22)] border-[3.5px] border-[#FFF7EA] bg-[#E9DDCB]"
              style={{
                borderTopLeftRadius: "50% 82%",
                borderTopRightRadius: "50% 82%",
                borderBottomLeftRadius: "2px",
                borderBottomRightRadius: "2px",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1400&q=90"
                alt="La Terrazza Warm Candlelit Dining Hall"
                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                style={{
                  filter: "sepia(0.18) saturate(1.18) contrast(1.04) brightness(1.02)",
                }}
              />
            </div>
          </motion.div>

          {/* CENTER: Editorial Story Stack (clean untouched parchment space, clear of building photo) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-4 lg:pl-0 text-left py-2"
          >
            {/* Eyebrow: OUR STORY + thin horizontal line */}
            <div className="flex items-center gap-4 mb-2">
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#7A512B] font-semibold">
                OUR STORY
              </span>
              <span className="h-[1px] w-14 bg-[#B98D57]" />
            </div>

            {/* Heading */}
            <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-[3.1rem] leading-[1.04] text-[#21150C] font-normal mb-3.5">
              A Place Where
              <br />
              Elegance Lives
            </h2>

            {/* Description */}
            <p className="text-[#4A3728] font-normal text-sm sm:text-[14.5px] leading-relaxed max-w-sm mb-5">
              La Terrazza is more than a restaurant — it&apos;s an experience. A perfect blend of
              fine dining, warm ambiance and unforgettable moments.
            </p>

            {/* Discover More Pill CTA */}
            <button
              onClick={() => setShowHeritageDetails((prev) => !prev)}
              className="group inline-flex items-center gap-3.5 rounded-full bg-gradient-to-b from-[#F9E3B3] via-[#DFB062] to-[#C28A38] text-[#1F150E] font-semibold text-xs sm:text-sm px-6 py-2.5 shadow-[0_8px_22px_rgba(206,150,67,0.42)] hover:brightness-105 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer border border-[#FFF1CE]/70"
            >
              <span>{showHeritageDetails ? "Hide Details" : "Discover More"}</span>
              <span className="w-6 h-6 rounded-full bg-[#1F150E] text-[#F9E3B3] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight size={13} />
              </span>
            </button>
          </motion.div>
        </div>

        {/* Expandable Heritage Highlights Strip when Discover More is clicked */}
        <AnimatePresence>
          {showHeritageDetails && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden"
            >
              <div className="mt-5 mb-3 pt-2">
                {/* Top Ornamental Divider */}
                <div className="flex items-center justify-center gap-3 mb-5 opacity-90">
                  <span className="h-[1px] w-24 sm:w-40 bg-gradient-to-r from-transparent via-[#A6783A]/70 to-[#4E3117]" />
                  <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#4E3117]" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C13.3 5.2 14.5 7.5 16.5 9.2C14.8 9.8 13.4 10.6 12 12C10.6 10.6 9.2 9.8 7.5 9.2C9.5 7.5 10.7 5.2 12 2ZM12 22C10.7 18.8 9.5 16.5 7.5 14.8C9.2 14.2 10.6 13.4 12 12C13.4 13.4 14.8 14.2 16.5 14.8C14.5 16.5 13.3 18.8 12 22ZM2 12C5.2 10.7 7.5 9.5 9.2 7.5C9.8 9.2 10.6 10.6 12 12C10.6 13.4 9.8 14.8 9.2 16.5C7.5 14.5 5.2 13.3 2 12ZM22 12C18.8 13.3 16.5 14.5 14.8 16.5C14.2 14.8 13.4 13.4 12 12C13.4 10.6 14.2 9.2 14.8 7.5C16.5 9.5 18.8 10.7 22 12Z" />
                  </svg>
                  <span className="h-[1px] w-24 sm:w-40 bg-gradient-to-l from-transparent via-[#A6783A]/70 to-[#4E3117]" />
                </div>

                {/* 3 Gold-Framed Culinary & Craft Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
                  {[
                    {
                      id: "skilled-cooks",
                      title: "Skilled Cooks",
                      description:
                        "Our skilled chefs bring passion and expertise to every dish.",
                      image:
                        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=85",
                      alt: "Plated Gourmet Cuisine by Skilled Cooks",
                      hasLeaves: true,
                      targetSection: "menu",
                      icon: (
                        <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 text-[#F4D078]" aria-hidden="true">
                          <path
                            d="M8.5 18.5V15.8C6.4 15.2 5 13.3 5 11.1C5 8.5 7.1 6.5 9.7 6.6C10.6 5 12.2 4 14 4C15.8 4 17.4 5 18.3 6.6C20.9 6.5 23 8.5 23 11.1C23 13.3 21.6 15.2 19.5 15.8V18.5H8.5Z"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M8.5 21.5H19.5M11 15.5V18.5M14 15V18.5M17 15.5V18.5"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      ),
                    },
                    {
                      id: "master-chefs",
                      title: "Master Chefs",
                      description:
                        "A team of master chefs crafting culinary excellence.",
                      image:
                        "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85",
                      alt: "Flame-Seared Signature Steak by Master Chefs",
                      hasLeaves: false,
                      targetSection: "experience",
                      icon: (
                        <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 text-[#F4D078]" aria-hidden="true">
                          <path
                            d="M7 21L19.5 6.5C20.5 7.8 20.4 9.8 19 11.4L10.5 21M21 21L8.5 6.5C7.5 7.8 7.6 9.8 9 11.4L17.5 21"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path d="M5.5 22.5L9 19M22.5 22.5L19 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                        </svg>
                      ),
                    },
                    {
                      id: "artisan-roaster",
                      title: "Artisan Roaster",
                      description:
                        "Expertly roasted coffee for the perfect experience.",
                      image:
                        "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=85",
                      alt: "Artisan Latte and Roasted Coffee Beans",
                      hasLeaves: true,
                      targetSection: "menu",
                      icon: (
                        <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 text-[#F4D078]" aria-hidden="true">
                          <ellipse
                            cx="11.5"
                            cy="15.2"
                            rx="4.3"
                            ry="6.2"
                            transform="rotate(-24 11.5 15.2)"
                            stroke="currentColor"
                            strokeWidth="1.55"
                          />
                          <path
                            d="M9.6 10.2C11.4 13.4 11.6 16.9 13.2 20.2"
                            stroke="currentColor"
                            strokeWidth="1.3"
                            strokeLinecap="round"
                          />
                          <ellipse
                            cx="17.8"
                            cy="12.6"
                            rx="3.7"
                            ry="5.4"
                            transform="rotate(20 17.8 12.6)"
                            stroke="currentColor"
                            strokeWidth="1.55"
                          />
                          <path
                            d="M19.2 8C17.8 10.9 17.6 14 16.4 17.1"
                            stroke="currentColor"
                            strokeWidth="1.3"
                            strokeLinecap="round"
                          />
                        </svg>
                      ),
                    },
                  ].map((card) => (
                    <div
                      key={card.id}
                      className="group relative rounded-2xl overflow-hidden border border-[#DFAF5C]/90 shadow-[0_10px_28px_rgba(148,100,32,0.22),0_0_0_1px_rgba(255,247,224,0.85)_inset] hover:shadow-[0_14px_34px_rgba(182,126,42,0.32),0_0_18px_rgba(246,210,126,0.35)] transition-all duration-300"
                      style={{
                        background:
                          "linear-gradient(135deg, #FFFDF9 0%, #FDF2DF 52%, #F5DBB4 100%)",
                      }}
                    >
                      {/* Top-right subtle golden leaf accent on outer cards */}
                      {card.hasLeaves && (
                        <svg
                          viewBox="0 0 80 60"
                          className="pointer-events-none absolute top-1 right-1 w-16 h-12 text-[#C89442]/55 z-10"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M74 6C62 12 52 22 44 35M63 14C56 12 49 14 45 19C52 20 59 19 63 14ZM54 24C47 22 40 25 36 30C43 31 50 29 54 24ZM68 20C67 27 62 32 56 34C59 28 63 23 68 20Z" />
                        </svg>
                      )}

                      {/* Right-side seamlessly blended photo — stays strictly in right half */}
                      <div
                        className="pointer-events-none absolute right-0 top-0 bottom-0 w-[52%] sm:w-[54%] overflow-hidden bg-gradient-to-br from-[#F3D9B8] to-[#D4A45B]"
                        style={{
                          maskImage:
                            "linear-gradient(to left, rgba(0,0,0,1) 44%, rgba(0,0,0,0.62) 70%, rgba(0,0,0,0) 100%)",
                          WebkitMaskImage:
                            "linear-gradient(to left, rgba(0,0,0,1) 44%, rgba(0,0,0,0.62) 70%, rgba(0,0,0,0) 100%)",
                        }}
                      >
                        <img
                          src={card.image}
                          alt={card.alt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>

                      {/* Left editorial content zone — clear of image focal area */}
                      <div className="relative z-10 p-5 sm:p-5 lg:p-6 pr-[44%] sm:pr-[46%] md:pr-[42%] lg:pr-[45%] flex flex-col justify-between min-h-[205px] sm:min-h-[218px]">
                        <div>
                          {/* Circular dark espresso medallion with champagne-gold ring */}
                          <div className="w-11 h-11 lg:w-12 lg:h-12 rounded-full bg-gradient-to-br from-[#2B1B10] via-[#1B1008] to-[#0D0703] border-[1.5px] border-[#EAC374] shadow-[0_6px_14px_rgba(33,21,12,0.38),0_0_10px_rgba(234,195,116,0.45)] flex items-center justify-center mb-3.5">
                            <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-full border border-[#D4A14C]/55 flex items-center justify-center">
                              {card.icon}
                            </div>
                          </div>

                          <h3 className="font-serif-luxury text-2xl md:text-[1.35rem] lg:text-[1.55rem] xl:text-[1.68rem] font-semibold text-[#1B1109] leading-tight mb-1.5">
                            {card.title}
                          </h3>
                          <p className="text-[12.5px] md:text-[12px] lg:text-[13px] text-[#3E2C1E] font-normal leading-snug">
                            {card.description}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            const target = document.getElementById(card.targetSection);
                            if (target) {
                              target.scrollIntoView({ behavior: "smooth" });
                            }
                          }}
                          className="mt-4 inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-semibold text-[#23150B] hover:text-[#8E5A1E] transition-colors cursor-pointer w-fit"
                        >
                          <span>Learn More</span>
                          <span className="w-5 h-5 rounded-full bg-[#1C1209] text-[#F9E3B3] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                            <ArrowRight size={11} />
                          </span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom Ornamental Divider */}
                <div className="flex items-center justify-center gap-3 mt-5 opacity-90">
                  <span className="h-[1px] w-24 sm:w-40 bg-gradient-to-r from-transparent via-[#A6783A]/70 to-[#4E3117]" />
                  <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#4E3117]" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C13.3 5.2 14.5 7.5 16.5 9.2C14.8 9.8 13.4 10.6 12 12C10.6 10.6 9.2 9.8 7.5 9.2C9.5 7.5 10.7 5.2 12 2ZM12 22C10.7 18.8 9.5 16.5 7.5 14.8C9.2 14.2 10.6 13.4 12 12C13.4 13.4 14.8 14.2 16.5 14.8C14.5 16.5 13.3 18.8 12 22ZM2 12C5.2 10.7 7.5 9.5 9.2 7.5C9.8 9.2 10.6 10.6 12 12C10.6 13.4 9.8 14.8 9.2 16.5C7.5 14.5 5.2 13.3 2 12ZM22 12C18.8 13.3 16.5 14.5 14.8 16.5C14.2 14.8 13.4 13.4 12 12C13.4 10.6 14.2 9.2 14.8 7.5C16.5 9.5 18.8 10.7 22 12Z" />
                  </svg>
                  <span className="h-[1px] w-24 sm:w-40 bg-gradient-to-l from-transparent via-[#A6783A]/70 to-[#4E3117]" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
