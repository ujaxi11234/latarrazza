import { motion } from "motion/react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.8, delay: 1.8 }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white text-[#514337] pointer-events-none"
    >
      <div className="text-center px-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-4"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-[#C6A46A] font-semibold block mb-2">
            The Centaurus Mall • Islamabad
          </span>
          <h1 className="font-serif-luxury text-4xl md:text-6xl tracking-widest font-light">
            LA TERRAZZA
          </h1>
        </motion.div>
        
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "120px" }}
          transition={{ duration: 1, delay: 0.3 }}
          className="h-[1px] bg-[#C6A46A] mx-auto mb-4"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-xs uppercase tracking-[0.2em] text-[#8A8177]"
        >
          An Elevated Dining Experience
        </motion.p>
      </div>
    </motion.div>
  );
}
