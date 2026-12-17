import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface SignatureExperiencesProps {
  onExploreMenu: (category?: string) => void;
}

interface ExperienceCard {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  icon: "dining" | "italian" | "dessert" | "terrace";
}

const EXPERIENCE_CARDS: ExperienceCard[] = [
  {
    id: "fine-dining",
    title: "Fine Dining",
    category: "Steaks",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85",
    alt: "Flame-seared fine dining steak with herbs and golden jus",
    icon: "dining",
  },
  {
    id: "italian-cuisine",
    title: "Italian Cuisine",
    category: "Pizza",
    image:
      "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=85",
    alt: "Artisan Italian pasta served on a warm ceramic plate",
    icon: "italian",
  },
  {
    id: "artisan-desserts",
    title: "Artisan Desserts",
    category: "Desserts",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    alt: "Layered dark chocolate dessert topped with fresh berries",
    icon: "dessert",
  },
  {
    id: "rooftop-terrace",
    title: "Rooftop Terrace",
    category: "All",
    image:
      "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=900&q=85",
    alt: "Sunset rooftop terrace dining overlooking the skyline",
    icon: "terrace",
  },
];

function ExperienceCardIcon({ type }: { type: ExperienceCard["icon"] }) {
  switch (type) {
    case "dining":
      return (
        <svg viewBox="0 0 28 28" fill="none" className="w-5 h-5 sm:w-6 sm:h-6 text-[#E6BA66] shrink-0" aria-hidden="true">
          {/* Crossed Fork */}
          <path
            d="M7.5 6.5L11 10M9.2 5L12.7 8.5M11 6.5L7.5 10C9 11.6 10.6 11.8 11.8 11L20.5 21.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Crossed Knife */}
          <path
            d="M20.5 6.5C18.2 7.8 16.8 10 15.8 12.2L7.5 21.5M20.5 6.5L14 14"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "italian":
      return (
        <svg viewBox="0 0 28 28" fill="none" className="w-5 h-5 sm:w-6 sm:h-6 text-[#E6BA66] shrink-0" aria-hidden="true">
          <path d="M14 6.5V8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="14" cy="5.5" r="1.2" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M6.5 17.5C6.5 12.8 9.9 9 14 9C18.1 9 21.5 12.8 21.5 17.5H6.5Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path d="M4.5 20.5H23.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "dessert":
      return (
        <svg viewBox="0 0 28 28" fill="none" className="w-5 h-5 sm:w-6 sm:h-6 text-[#E6BA66] shrink-0" aria-hidden="true">
          <path
            d="M14 5.5C14.8 4.4 16 4.4 16.5 5.4C17.2 6.8 15.6 8.2 14 8.2C12.4 8.2 10.8 6.8 11.5 5.4C12 4.4 13.2 4.4 14 5.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <rect x="7" y="10" width="14" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
          <rect x="5.5" y="15" width="17" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4.5 21H23.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "terrace":
      return (
        <svg viewBox="0 0 28 28" fill="none" className="w-5 h-5 sm:w-6 sm:h-6 text-[#E6BA66] shrink-0" aria-hidden="true">
          <path
            d="M7.5 6.5H20.5L19.5 12.2C19.1 14.8 16.8 16.8 14 16.8C11.2 16.8 8.9 14.8 8.5 12.2L7.5 6.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M14 16.8V22M10 22H18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M10.5 10.5H17.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
  }
}

export function SignatureExperiences({ onExploreMenu }: SignatureExperiencesProps) {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#0E0805] text-[#FFF9F0] pt-0 pb-0 scroll-mt-20"
    >
      {/* Full-Bleed Candlelit Restaurant Interior Backdrop reaching cleanly under the top wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-75"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=85')",
          filter: "blur(2px) saturate(1.15) contrast(1.06) brightness(0.78)",
        }}
      />

      {/* Left-Side Lush Warm-Lit Indoor Foliage Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-[34%] sm:w-[26%] opacity-85"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1000&q=85')",
          backgroundSize: "cover",
          backgroundPosition: "left center",
          filter: "blur(1.5px) sepia(0.22) brightness(0.72) contrast(1.12)",
          maskImage: "linear-gradient(to right, rgba(0,0,0,1) 25%, rgba(0,0,0,0.45) 65%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, rgba(0,0,0,1) 25%, rgba(0,0,0,0.45) 65%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Deep Velvety Center Dark Scrim so center heading pops cleanly while keeping left & right candlelit ambiance rich */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 52% 85% at 48% 52%, rgba(12,7,4,0.94) 0%, rgba(14,8,4,0.88) 48%, rgba(14,8,4,0.44) 78%, rgba(14,8,4,0.18) 100%)",
        }}
      />

      {/* Top-Left Diagonal Golden Light Rays + Warm Ambient Bokeh Spots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 13% 16%, rgba(255,222,145,0.42) 0%, rgba(235,172,72,0.18) 12%, transparent 28%), radial-gradient(circle at 83% 28%, rgba(255,212,130,0.34) 0%, rgba(220,158,64,0.12) 9%, transparent 20%), radial-gradient(circle at 21% 31%, rgba(244,188,92,0.18) 0%, transparent 11%), linear-gradient(128deg, rgba(255,216,136,0.14) 0%, rgba(255,216,136,0.04) 24%, transparent 45%)",
        }}
      />
      {/* Crisp Bokeh Light Dots matching floating warm candle sparkles */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[20%] left-[12%] w-2.5 h-2.5 rounded-full bg-[#FFE8B0]/80 blur-[2px] shadow-[0_0_16px_6px_rgba(244,190,88,0.5)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[27%] left-[83%] w-3 h-3 rounded-full bg-[#FFE5A8]/85 blur-[2px] shadow-[0_0_20px_7px_rgba(244,186,82,0.55)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none hidden sm:block top-[38%] left-[21%] absolute w-2 h-2 rounded-full bg-[#F6C874]/60 blur-[2px]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none hidden sm:block bottom-[26%] right-[6%] absolute w-4 h-4 rounded-full bg-[#F2BD64]/45 blur-[5px]"
      />

      {/* Top Sweeping Metallic Champagne-Gold Wave — parchment above curve, transparent below curve so ZERO black gap */}
      <div className="pointer-events-none relative z-20 w-full overflow-hidden leading-none bg-transparent">
        <svg
          viewBox="0 0 1440 82"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-14 md:h-16 block"
        >
          <defs>
            <linearGradient id="storyParchmentBridge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F3D9B8" />
              <stop offset="44%" stopColor="#FBEBD7" />
              <stop offset="74%" stopColor="#F8E2C6" />
              <stop offset="100%" stopColor="#F1D3AE" />
            </linearGradient>
            <linearGradient id="storyBottomRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFF7DC" />
              <stop offset="18%" stopColor="#D79E49" />
              <stop offset="46%" stopColor="#FCE7B2" />
              <stop offset="76%" stopColor="#C88B36" />
              <stop offset="92%" stopColor="#FFF5D4" />
              <stop offset="100%" stopColor="#D39842" />
            </linearGradient>
            <filter id="ribbonGlowBottom" x="-5%" y="-50%" width="110%" height="200%">
              <feGaussianBlur stdDeviation="2.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Above the curve matches OurStory parchment seamlessly */}
          <path
            d="M0,0 L1440,0 L1440,26 C1230,72 960,74 680,44 C420,16 180,10 0,48 Z"
            fill="url(#storyParchmentBridge)"
          />
          {/* Rich metallic 3D champagne-gold ribbon */}
          <path
            d="M0,44 C180,6 420,12 680,40 C960,70 1230,68 1440,22 L1440,30 C1230,76 960,78 680,48 C420,20 180,14 0,52 Z"
            fill="url(#storyBottomRibbon)"
            filter="url(#ribbonGlowBottom)"
          />
          {/* Bright specular gold highlight thread */}
          <path
            d="M0,48 C180,10 420,16 680,44 C960,74 1230,72 1440,26"
            fill="none"
            stroke="#FFF9E6"
            strokeWidth="1.5"
            opacity="0.92"
          />
        </svg>
      </div>

      {/* Content Container with clean vertical breathing room below the wave */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-4 sm:pt-6 pb-8 sm:pb-12">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-6 sm:mb-8"
        >
          <div className="flex items-center justify-center gap-3 sm:gap-5 mb-2">
            <span className="h-[1px] w-10 sm:w-20 bg-gradient-to-r from-transparent to-[#D6A656]" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#E6BC6E] font-medium">
              Dining Experiences
            </span>
            <span className="h-[1px] w-10 sm:w-20 bg-gradient-to-l from-transparent to-[#D6A656]" />
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-[2.65rem] md:text-[3rem] text-[#FFF9F0] font-normal tracking-wide leading-[1.1] mb-2">
            Signature Experiences
          </h2>

          <p className="text-[#E6D9C5]/85 font-light text-xs sm:text-sm">
            From gourmet cuisine to breathtaking views, every detail is crafted for you.
          </p>
        </motion.div>

        {/* 4 Experience Cards Row: tightly framed between header and bottom wave */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {EXPERIENCE_CARDS.map((card, index) => (
            <motion.button
              key={card.id}
              type="button"
              onClick={() => onExploreMenu(card.category)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              className="group relative rounded-2xl overflow-hidden bg-[#100805] border border-[#DFB062]/75 hover:border-[#FFE5A8] shadow-[0_12px_28px_rgba(0,0,0,0.65),0_0_16px_rgba(214,166,86,0.16)] hover:shadow-[0_16px_34px_rgba(0,0,0,0.72),0_0_24px_rgba(246,210,126,0.3)] transition-all duration-300 flex flex-col text-left cursor-pointer"
            >
              {/* Subtle top-left specular gold glint on first card matching screenshot */}
              {index === 0 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 -left-2 w-12 h-12 rounded-full bg-[radial-gradient(circle,rgba(255,244,205,0.85)_0%,rgba(236,184,84,0.35)_38%,transparent_72%)] z-20"
                />
              )}

              {/* Clean dish / terrace photo on top with seamless bottom blend into card footer */}
              <div className="relative w-full aspect-[16/9] overflow-hidden bg-gradient-to-br from-[#2B1B10] to-[#100805]">
                <img
                  src={card.image}
                  alt={card.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                {/* Soft bottom edge fade only at the very bottom 18% of photo frame so no harsh line exists */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-[#100805] to-transparent"
                />
              </div>

              {/* Seamless dark footer bar strictly below the dish subject — full untruncated titles on mobile */}
              <div className="w-full bg-[#100805] px-2.5 sm:px-4 pt-1.5 pb-2.5 sm:pb-3 flex items-center justify-between gap-1.5 sm:gap-2">
                <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                  <span className="shrink-0 scale-90 sm:scale-100">
                    <ExperienceCardIcon type={card.icon} />
                  </span>
                  <h3 className="font-serif-luxury text-[11.5px] min-[390px]:text-[13px] sm:text-[1.05rem] lg:text-[1.14rem] text-[#FFF8EE] font-normal leading-tight group-hover:text-[#F5D99E] transition-colors">
                    {card.title}
                  </h3>
                </div>

                <span className="w-5 h-5 sm:w-7 sm:h-7 rounded-full border border-[#D6A656]/75 bg-[#1B110A] text-[#E6BC6E] flex items-center justify-center shrink-0 group-hover:bg-[#E6BC6E] group-hover:text-[#160E08] transition-colors">
                  <ArrowRight size={11} className="sm:w-[13px] sm:h-[13px] group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Bottom Sweeping Metallic Champagne-Gold Wave — transparent above so dark photo reaches ribbon directly */}
      <div className="pointer-events-none relative z-20 w-full overflow-hidden leading-none bg-transparent -mb-[1px]">
        <svg
          viewBox="0 0 1440 76"
          preserveAspectRatio="none"
          className="w-full h-9 sm:h-12 md:h-14 block"
        >
          <defs>
            <linearGradient id="menuTopParchmentBridge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F7E3C6" />
              <stop offset="46%" stopColor="#FDF1DF" />
              <stop offset="78%" stopColor="#F8E2C5" />
              <stop offset="100%" stopColor="#F1D3AE" />
            </linearGradient>
            <linearGradient id="sigBottomRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFF7DC" />
              <stop offset="22%" stopColor="#D79E49" />
              <stop offset="50%" stopColor="#FCE7B2" />
              <stop offset="78%" stopColor="#C88B36" />
              <stop offset="93%" stopColor="#FFF5D4" />
              <stop offset="100%" stopColor="#D39842" />
            </linearGradient>
            <filter id="sigRibbonGlow" x="-5%" y="-50%" width="110%" height="200%">
              <feGaussianBlur stdDeviation="2.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Below the wave matches MenuSection champagne parchment gradient 1:1 */}
          <path
            d="M0,16 C240,66 520,68 820,38 C1080,12 1280,16 1440,48 L1440,76 L0,76 Z"
            fill="url(#menuTopParchmentBridge)"
          />
          {/* Rich metallic 3D champagne-gold ribbon */}
          <path
            d="M0,12 C240,62 520,64 820,34 C1080,8 1280,12 1440,44 L1440,52 C1280,20 1080,16 820,42 C520,72 240,70 0,20 Z"
            fill="url(#sigBottomRibbon)"
            filter="url(#sigRibbonGlow)"
          />
          {/* Bright specular gold highlight thread */}
          <path
            d="M0,16 C240,66 520,68 820,38 C1080,12 1280,16 1440,48"
            fill="none"
            stroke="#FFF9E6"
            strokeWidth="1.5"
            opacity="0.92"
          />
        </svg>
      </div>
    </section>
  );
}
