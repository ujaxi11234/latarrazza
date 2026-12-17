import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Play, ShieldCheck, Star, Users, X, MapPin } from "lucide-react";
import { RESTAURANT_INFO } from "../data/restaurantData";

export function ExperienceSection() {
  const [showcaseOpen, setShowcaseOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const highlights = [
    {
      id: "exquisite-ambiance",
      title: "Exquisite Ambiance",
      description:
        "Step into a world of elegance, luxury, and comfort, complemented by breathtaking views and refined decor.",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85",
      alt: "Candlelit fine dining table with warm lamp and glassware",
      targetId: "gallery",
      icon: <Star className="text-[#E8BC6F]" size={19} />,
    },
    {
      id: "uncompromised-quality",
      title: "Uncompromised Quality",
      description:
        "Savor excellence in every bite, crafted with premium ingredients and meticulous care.",
      image:
        "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85",
      alt: "Gourmet grilled lamb chops plated with fine culinary precision",
      targetId: "menu",
      icon: <ShieldCheck className="text-[#E8BC6F]" size={19} />,
    },
    {
      id: "warm-hospitality",
      title: "Warm Hospitality",
      description:
        "Feel at home with our attentive staff dedicated to making your experience truly memorable.",
      image:
        "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=85",
      alt: "Attentive luxury table service and hospitality",
      targetId: "reservations",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-[#E8BC6F]" aria-hidden="true">
          <path d="M12 5.5V7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="4.5" r="1" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M5.5 16C5.5 11.6 8.4 8 12 8C15.6 8 18.5 11.6 18.5 16H5.5Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path d="M3.5 19H20.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      id: "memorable-occasions",
      title: "Memorable Occasions",
      description:
        "Celebrate life's special moments with us — from intimate dinners to grand celebrations.",
      image:
        "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=900&q=85",
      alt: "Celebratory candlelit evening table setting",
      targetId: "reservations",
      icon: <Users className="text-[#E8BC6F]" size={19} />,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#11120B] text-[#FFFDF8] pt-0 pb-0">
      {/* Subtle Ambient Olive-Espresso Dining Room Texture on Right Half */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-right opacity-30"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=80')",
          filter: "blur(4px) sepia(0.35) brightness(0.7)",
          maskImage: "linear-gradient(to left, rgba(0,0,0,0.9) 15%, rgba(0,0,0,0.2) 55%, rgba(0,0,0,0) 85%)",
          WebkitMaskImage:
            "linear-gradient(to left, rgba(0,0,0,0.9) 15%, rgba(0,0,0,0.2) 55%, rgba(0,0,0,0) 85%)",
        }}
      />

      {/* Warm Olive-Gold Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 2% 24%, rgba(164, 152, 74, 0.22) 0%, transparent 25%), radial-gradient(circle at 96% 78%, rgba(188, 166, 86, 0.20) 0%, transparent 26%), radial-gradient(circle at 65% 40%, rgba(44, 42, 20, 0.36) 0%, transparent 60%)",
        }}
      />

      {/* Top Sweeping Metallic Gold Wave — MenuSection parchment above curve, transparent below so dark photo & olive glow reach ribbon */}
      <div className="pointer-events-none relative z-20 w-full overflow-hidden leading-none bg-transparent -mt-[1px]">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="w-full h-9 sm:h-12 md:h-14 block"
        >
          <defs>
            <linearGradient id="menuBottomBridge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F7E3C6" />
              <stop offset="46%" stopColor="#FDF1DF" />
              <stop offset="78%" stopColor="#F8E2C5" />
              <stop offset="100%" stopColor="#F1D3AE" />
            </linearGradient>
            <linearGradient id="expTopRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFF7DC" />
              <stop offset="22%" stopColor="#D79E49" />
              <stop offset="52%" stopColor="#FCE7B2" />
              <stop offset="80%" stopColor="#C88B36" />
              <stop offset="100%" stopColor="#FFEFA8" />
            </linearGradient>
            <filter id="expTopGlow" x="-5%" y="-50%" width="110%" height="200%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d="M0,0 L1440,0 L1440,40 C1330,18 1180,12 980,30 C640,62 280,66 0,18 Z"
            fill="url(#menuBottomBridge)"
          />
          <path
            d="M0,14 C280,62 640,58 980,26 C1180,8 1330,14 1440,36 L1440,43 C1330,21 1180,15 980,33 C640,65 280,69 0,21 Z"
            fill="url(#expTopRibbon)"
            filter="url(#expTopGlow)"
          />
        </svg>
      </div>

      {/* Top-Left & Bottom-Right Olive Sprig Silhouettes */}
      <svg
        viewBox="0 0 120 180"
        className="pointer-events-none absolute left-0 top-10 sm:top-12 w-20 sm:w-28 text-[#8D8A46]/70 z-10"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M-4 10 C22 36 48 64 76 110" stroke="#6E6B33" strokeWidth="2" fill="none" />
        <path d="M18 32 C34 20 52 24 48 42 C34 46 22 40 18 32 Z" />
        <path d="M16 54 C0 64 -4 82 14 84 C26 74 26 60 16 54 Z" />
        <path d="M44 64 C64 52 80 60 74 78 C58 80 46 72 44 64 Z" />
        <path d="M44 86 C26 98 24 116 42 116 C54 106 54 92 44 86 Z" />
      </svg>

      <svg
        viewBox="0 0 120 150"
        className="pointer-events-none absolute right-0 bottom-12 sm:bottom-14 w-20 sm:w-28 text-[#96914A]/75 z-10"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M124 142 C96 112 72 80 48 34" stroke="#736F36" strokeWidth="2" fill="none" />
        <path d="M98 112 C116 102 118 82 100 80 C88 92 88 106 98 112 Z" />
        <path d="M84 96 C64 106 52 96 58 78 C74 78 86 86 84 96 Z" />
        <path d="M70 70 C88 58 90 40 72 40 C60 52 60 64 70 70 Z" />
      </svg>

      {/* Main Two-Column Content */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-5 sm:pt-7 pb-8 sm:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT COLUMN: Title + Description + Featured Terrace Video Frame */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-4 mb-3">
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#D8B06A] font-medium">
                The La Terrazza Promise
              </span>
              <span className="h-[1px] w-12 bg-[#D8B06A]/65" />
            </div>

            {/* 3-Line Display Heading */}
            <h2 className="font-serif-luxury text-4xl sm:text-5xl xl:text-[3.35rem] font-normal leading-[1.04] tracking-tight mb-4">
              <span className="block text-[#FFFDF8]">An Exceptional</span>
              <span className="block italic text-[#E8BC6F]">Hospitality</span>
              <span className="block text-[#FFFDF8]">Standard</span>
            </h2>

            {/* Thin Gold Divider with 4-Point Diamond Star */}
            <div className="flex items-center gap-2 mb-4">
              <span className="h-[1px] w-28 bg-gradient-to-r from-[#E8BC6F] to-[#E8BC6F]/35" />
              <span className="text-[#E8BC6F] text-xs leading-none" aria-hidden="true">
                ✦
              </span>
            </div>

            <p className="text-[#DFD7C8]/90 font-light text-xs sm:text-[14.5px] leading-relaxed max-w-md mb-6">
              We believe that true luxury lies in the details—from the warmth of our welcome to the precision of our seasoning and the elegance of our table setting.
            </p>

            {/* Rooftop Terrace Preview Frame with Interactive Play Button */}
            <div
              onClick={() => setShowcaseOpen(true)}
              className="group relative rounded-xl overflow-hidden aspect-[16/9] border border-[#DFB062]/75 shadow-[0_14px_34px_rgba(0,0,0,0.65),0_0_20px_rgba(214,166,86,0.16)] cursor-pointer bg-[#19160D]"
            >
              <img
                src="https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=1200&q=85"
                alt="La Terrazza Rooftop Dining Experience"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"
              />
              <button
                type="button"
                aria-label="Play La Terrazza Hospitality Showcase"
                className="absolute inset-0 m-auto w-14 h-14 rounded-full border-2 border-[#E8BC6F]/90 bg-[#14100A]/70 backdrop-blur-sm flex items-center justify-center shadow-[0_0_24px_rgba(232,188,111,0.4)] group-hover:scale-110 transition-transform cursor-pointer"
              >
                <Play size={20} className="text-[#F5D99E] fill-[#F5D99E] ml-0.5" />
              </button>
            </div>

            {/* Bottom Action Link */}
            <button
              type="button"
              onClick={() => scrollToSection("gallery")}
              className="mt-4 inline-flex items-center gap-3 text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#E6D7BA] hover:text-[#E8BC6F] transition-colors cursor-pointer group"
            >
              <span>Experience La Terrazza</span>
              <span className="h-[1px] w-7 bg-[#E8BC6F]/70" />
              <span className="w-7 h-7 rounded-full border border-[#E8BC6F]/75 flex items-center justify-center group-hover:bg-[#E8BC6F] group-hover:text-[#14100A] transition-colors">
                <ArrowRight size={13} />
              </span>
            </button>
          </motion.div>

          {/* RIGHT COLUMN: 2×2 Grid of Gold-Framed Hospitality Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {highlights.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative rounded-xl overflow-hidden border border-[#DFB062]/70 hover:border-[#FFE5A8] shadow-[0_12px_30px_rgba(0,0,0,0.6),0_0_16px_rgba(214,166,86,0.12)] transition-all duration-300"
                style={{
                  background:
                    "linear-gradient(135deg, #272415 0%, #17150C 48%, #0E0C07 100%)",
                }}
              >
                {/* Right-side Seamlessly Masked Luxury Photo */}
                <div
                  className="pointer-events-none absolute right-0 top-0 bottom-0 w-[62%] overflow-hidden"
                  style={{
                    maskImage:
                      "linear-gradient(to left, rgba(0,0,0,0.92) 32%, rgba(0,0,0,0.48) 64%, rgba(0,0,0,0) 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to left, rgba(0,0,0,0.92) 32%, rgba(0,0,0,0.48) 64%, rgba(0,0,0,0) 100%)",
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Dark Left Scrim ensuring crisp high-contrast legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(16,15,8,0.96) 0%, rgba(20,18,10,0.86) 52%, rgba(20,18,10,0.22) 100%)",
                  }}
                />

                {/* Card Foreground Content */}
                <div className="relative z-10 p-5 sm:p-6 pr-[18%] flex flex-col justify-between min-h-[210px] sm:min-h-[224px]">
                  <div>
                    <div className="w-11 h-11 rounded-full border border-[#E8BC6F]/80 bg-[#1B170D]/85 shadow-[0_0_12px_rgba(232,188,111,0.2)] flex items-center justify-center mb-3.5">
                      {item.icon}
                    </div>

                    <h3 className="font-serif-luxury text-xl sm:text-[1.45rem] font-medium text-[#FFF8EE] mb-2 leading-tight">
                      {item.title}
                    </h3>

                    <p className="text-[#DCD4C3]/85 font-light text-xs sm:text-[13px] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToSection(item.targetId)}
                    className="mt-4 inline-flex items-center gap-2.5 text-xs font-medium text-[#F5EFE4] hover:text-[#E8BC6F] transition-colors cursor-pointer w-fit"
                  >
                    <span>Learn More</span>
                    <span className="w-6 h-6 rounded-full border border-[#E8BC6F]/75 flex items-center justify-center group-hover:bg-[#E8BC6F] group-hover:text-[#14100A] transition-colors">
                      <ArrowRight size={11} />
                    </span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Sweeping Metallic Gold Wave — transparent above so dark photo reaches ribbon, matching GallerySection parchment below */}
      <div className="pointer-events-none relative z-20 w-full overflow-hidden leading-none bg-transparent -mb-[1px]">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="w-full h-9 sm:h-12 md:h-14 block"
        >
          <defs>
            <linearGradient id="galleryTopBridge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F6DFC0" />
              <stop offset="48%" stopColor="#FDF1DF" />
              <stop offset="100%" stopColor="#F4D8B3" />
            </linearGradient>
            <linearGradient id="expBottomRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFF7DC" />
              <stop offset="28%" stopColor="#D79E49" />
              <stop offset="56%" stopColor="#FCE7B2" />
              <stop offset="84%" stopColor="#C88B36" />
              <stop offset="100%" stopColor="#FFEFA8" />
            </linearGradient>
            <filter id="expBottomGlow" x="-5%" y="-50%" width="110%" height="200%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d="M0,26 C260,64 620,62 960,30 C1180,10 1320,16 1440,42 L1440,72 L0,72 Z"
            fill="url(#galleryTopBridge)"
          />
          <path
            d="M0,22 C260,60 620,58 960,26 C1180,6 1320,12 1440,38 L1440,45 C1320,19 1180,13 960,33 C620,65 260,67 0,29 Z"
            fill="url(#expBottomRibbon)"
            filter="url(#expBottomGlow)"
          />
        </svg>
      </div>

      {/* Hospitality Showcase Modal when Play Button is Clicked */}
      <AnimatePresence>
        {showcaseOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowcaseOpen(false)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-xl overflow-hidden bg-[#16130B] border border-[#E8BC6F]/55 shadow-2xl text-[#FFF8EE]"
            >
              <button
                type="button"
                onClick={() => setShowcaseOpen(false)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 text-white hover:bg-[#E8BC6F] hover:text-[#16130B] transition-colors cursor-pointer"
                aria-label="Close hospitality showcase"
              >
                <X size={20} />
              </button>
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=1200&q=85"
                  alt="La Terrazza Terrace Evening View"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16130B] via-transparent to-black/25" />
                <div className="absolute bottom-4 left-6 flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#E8BC6F]">
                  <MapPin size={14} />
                  <span>{RESTAURANT_INFO.address}</span>
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="font-serif-luxury text-2xl sm:text-3xl mb-2">
                  The La Terrazza Hospitality Promise
                </h3>
                <p className="text-xs sm:text-sm text-[#DCD4C3]/85 leading-relaxed mb-6">
                  From attentive table-side service to panoramic twilight dining over Islamabad, every detail at La Terrazza is curated to transform an evening meal into a lasting memory.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setShowcaseOpen(false);
                    scrollToSection("reservations");
                  }}
                  className="rounded-full bg-gradient-to-b from-[#F9E3B3] via-[#DFB062] to-[#C28A38] text-[#1F150E] font-semibold text-xs px-6 py-2.5 cursor-pointer"
                >
                  Reserve Your Table
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
