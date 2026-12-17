import { motion } from "motion/react";

export function BrandMarquee() {
  const marqueeItems = [
    "LA TERRAZZA",
    "THE CENTAURUS MALL",
    "ISLAMABAD",
    "AN ELEVATED DINING EXPERIENCE",
    "PRIME STEAKS",
    "MEDITERRANEAN & PAN ASIAN",
  ];

  return (
    <div className="bg-[#F7F2E9] py-6 sm:py-8 overflow-hidden relative select-none">
      <div className="flex whitespace-nowrap overflow-hidden mb-2">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 30,
          }}
          className="flex items-center gap-10 text-xl sm:text-2xl md:text-3xl uppercase tracking-[0.25em] font-serif-luxury text-[#59483D] font-normal shrink-0"
        >
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((text, idx) => (
            <div key={idx} className="flex items-center gap-10">
              <span className="hover:text-[#B96F50] transition-colors cursor-default">
                {text}
              </span>
              <span className="text-[#C4A16A]">✦</span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="text-center pt-2">
        <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#B96F50] font-semibold">
          AN ELEVATED DINING EXPERIENCE · THE CENTAURUS MALL ISLAMABAD
        </span>
      </div>
    </div>
  );
}
