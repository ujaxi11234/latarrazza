import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GALLERY_IMAGES, GalleryImage } from "../data/restaurantData";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

const TOTAL_SLIDES = 4;

export function GallerySection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeImage, setActiveImage] = useState<GalleryImage | null>(null);

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + TOTAL_SLIDES) % TOTAL_SLIDES);
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % TOTAL_SLIDES);
  };

  const visibleImages = Array.from({ length: 5 }, (_, offset) => {
    const index = (activeSlide + offset) % GALLERY_IMAGES.length;
    return {
      ...GALLERY_IMAGES[index],
      displayKey: `${GALLERY_IMAGES[index].id}-${activeSlide}-${offset}`,
    };
  });

  const handleLightboxPrev = () => {
    if (!activeImage) return;
    const currentIndex = GALLERY_IMAGES.findIndex((img) => img.id === activeImage.id);
    const prevIndex = (currentIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
    setActiveImage(GALLERY_IMAGES[prevIndex]);
  };

  const handleLightboxNext = () => {
    if (!activeImage) return;
    const currentIndex = GALLERY_IMAGES.findIndex((img) => img.id === activeImage.id);
    const nextIndex = (currentIndex + 1) % GALLERY_IMAGES.length;
    setActiveImage(GALLERY_IMAGES[nextIndex]);
  };

  return (
    <section
      id="gallery"
      className="relative overflow-hidden text-[#21150C] pt-10 sm:pt-14 pb-10 sm:pb-14 scroll-mt-20"
      style={{
        background:
          "linear-gradient(90deg, #F6DFC0 0%, #FDF1DF 48%, #F4D8B3 100%)",
      }}
    >
      {/* Subtle Champagne-Gold Ambient Glows faded smoothly away from top & bottom edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 14% 50%, rgba(223,176,98,0.22) 0%, transparent 36%), radial-gradient(circle at 86% 52%, rgba(206,150,67,0.20) 0%, transparent 36%)",
          maskImage: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 24%, rgba(0,0,0,1) 76%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 24%, rgba(0,0,0,1) 76%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Delicate Botanical Olive-Gold Leaves matching Our Story & Our Menu */}
      <svg
        viewBox="0 0 110 260"
        className="pointer-events-none hidden sm:block absolute -left-3 top-4 w-20 lg:w-24 text-[#86683B]/55 z-0"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M10 258 C24 202 38 148 76 92" stroke="#6D5128" strokeWidth="1.5" fill="none" />
        <path d="M22 212 C6 202 2 186 14 176 C26 186 30 202 22 212 Z" />
        <path d="M36 184 C52 174 62 182 58 198 C44 200 34 194 36 184 Z" />
        <path d="M38 158 C20 148 18 130 32 122 C44 134 46 148 38 158 Z" />
        <path d="M54 132 C70 120 82 128 78 144 C64 146 54 140 54 132 Z" />
      </svg>

      <svg
        viewBox="0 0 120 260"
        className="pointer-events-none hidden sm:block absolute -right-3 bottom-12 w-20 lg:w-24 text-[#86683B]/55 z-0"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M104 252 C88 198 74 142 36 86" stroke="#6D5128" strokeWidth="1.5" fill="none" />
        <path d="M90 212 C108 202 112 184 98 174 C86 186 82 202 90 212 Z" />
        <path d="M74 184 C58 174 48 182 52 198 C66 200 76 194 74 184 Z" />
        <path d="M74 156 C92 146 94 128 80 120 C68 132 66 148 74 156 Z" />
        <path d="M56 128 C40 116 28 124 32 140 C46 142 56 136 56 128 Z" />
      </svg>

      <div className="relative z-10 max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 pb-10 sm:pb-14">
        {/* Centered Header: GALLERY + Moments at La Terrazza */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-7 sm:mb-9"
        >
          <div className="flex items-center justify-center gap-3 sm:gap-5 mb-2">
            <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#B98D57]" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#7A512B] font-semibold">
              Gallery
            </span>
            <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#B98D57]" />
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-[2.95rem] font-normal tracking-wide leading-tight text-[#1D120A]">
            Moments at <span className="italic text-[#9E6320]">La Terrazza</span>
          </h2>
        </motion.div>

        {/* Horizontal 5-Card Carousel with Left & Right Circular Gold Arrow Controls */}
        <div className="relative flex items-center gap-2 sm:gap-4">
          {/* Left Circular Gold Arrow Button */}
          <button
            type="button"
            onClick={handlePrevSlide}
            aria-label="Previous gallery photos"
            className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-[#C89445] bg-gradient-to-b from-[#FFF7E6] to-[#EED2A1] hover:from-[#26170D] hover:to-[#150C06] text-[#3B2412] hover:text-[#F6DA9D] flex items-center justify-center shrink-0 transition-all duration-200 shadow-[0_6px_16px_rgba(148,100,32,0.22)] cursor-pointer active:scale-95"
          >
            <ArrowLeft size={16} />
          </button>

          {/* 5-Thumbnail Strip (2 visible on mobile, 3 on sm, 5 on lg) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3.5 lg:gap-4 flex-1 overflow-hidden py-1">
            {visibleImages.map((img, idx) => (
              <motion.button
                key={img.displayKey}
                type="button"
                initial={{ opacity: 0.5, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35 }}
                onClick={() => setActiveImage(img)}
                aria-label={`View ${img.title}`}
                className={`group relative rounded-xl overflow-hidden aspect-[16/10] border-2 border-[#C89445]/80 hover:border-[#8E561C] bg-[#EFE0C7] shadow-[0_10px_24px_rgba(120,76,22,0.18)] hover:shadow-[0_14px_30px_rgba(148,100,32,0.3)] transition-all duration-300 cursor-pointer ${
                  idx >= 2 ? "hidden sm:block" : "block"
                } ${idx >= 3 ? "sm:hidden lg:block" : ""}`}
              >
                <img
                  src={img.url}
                  alt={img.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </motion.button>
            ))}
          </div>

          {/* Right Circular Gold Arrow Button */}
          <button
            type="button"
            onClick={handleNextSlide}
            aria-label="Next gallery photos"
            className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-[#C89445] bg-gradient-to-b from-[#FFF7E6] to-[#EED2A1] hover:from-[#26170D] hover:to-[#150C06] text-[#3B2412] hover:text-[#F6DA9D] flex items-center justify-center shrink-0 transition-all duration-200 shadow-[0_6px_16px_rgba(148,100,32,0.22)] cursor-pointer active:scale-95"
          >
            <ArrowRight size={16} />
          </button>
        </div>

        {/* 4 Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-5 sm:mt-6">
          {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => {
            const isActive = activeSlide === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Gallery slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "w-6 bg-gradient-to-r from-[#C88E38] to-[#9E6320] shadow-[0_0_8px_rgba(190,132,46,0.5)]"
                    : "w-1.5 bg-[#B98D57]/45 hover:bg-[#9E6320]/75"
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal with Prev/Next Navigation */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImage(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
          >
            <button
              type="button"
              onClick={() => setActiveImage(null)}
              className="absolute top-5 right-5 text-white bg-white/10 hover:bg-[#D6A656] hover:text-[#160D07] p-2.5 rounded-full transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X size={22} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleLightboxPrev();
              }}
              aria-label="Previous photo"
              className="hidden sm:flex mr-4 w-11 h-11 rounded-full border border-[#D6A656]/75 bg-[#191009]/85 hover:bg-[#E6BC6E] text-[#E6BC6E] hover:text-[#160D07] items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <ArrowLeft size={18} />
            </button>

            <div
              className="relative max-w-4xl w-full rounded-xl overflow-hidden bg-[#140B06] border border-[#D6A656]/45 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeImage.url}
                alt={activeImage.title}
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[72vh] object-contain mx-auto bg-black"
              />
              <div className="p-4 sm:p-6 bg-[#1B110A] text-[#F7F2E9] flex items-center justify-between gap-4 border-t border-[#D6A656]/25">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#E6BC6E] block mb-1">
                    {activeImage.category}
                  </span>
                  <h3 className="font-serif-luxury text-xl sm:text-2xl font-normal text-[#FFF8EE]">
                    {activeImage.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2 sm:hidden">
                  <button
                    type="button"
                    onClick={handleLightboxPrev}
                    className="p-2 rounded-full border border-[#D6A656]/60 text-[#E6BC6E]"
                    aria-label="Previous photo"
                  >
                    <ArrowLeft size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={handleLightboxNext}
                    className="p-2 rounded-full border border-[#D6A656]/60 text-[#E6BC6E]"
                    aria-label="Next photo"
                  >
                    <ArrowRight size={15} />
                  </button>
                </div>
                <span className="hidden sm:inline text-xs uppercase tracking-widest text-[#C9B396]">
                  La Terrazza Islamabad
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleLightboxNext();
              }}
              aria-label="Next photo"
              className="hidden sm:flex ml-4 w-11 h-11 rounded-full border border-[#D6A656]/75 bg-[#191009]/85 hover:bg-[#E6BC6E] text-[#E6BC6E] hover:text-[#160D07] items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <ArrowRight size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
