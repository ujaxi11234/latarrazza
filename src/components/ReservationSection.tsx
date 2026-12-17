import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Phone,
  User,
  Users,
} from "lucide-react";
import confetti from "canvas-confetti";
import { RESTAURANT_INFO } from "../data/restaurantData";

export function ReservationSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
  });
  const [dateInputType, setDateInputType] = useState<"text" | "date">("text");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#E6BC6E", "#F9E3B3", "#C28A38"],
      });
    }, 650);
  };

  const resetForm = () => {
    setSubmitted(false);
    setDateInputType("text");
    setFormData({
      name: "",
      phone: "",
      date: "",
      time: "",
      guests: "2",
    });
  };

  return (
    <section
      id="reservations"
      className="relative overflow-hidden bg-[#0B0603] text-[#FFF9F0] pt-0 pb-0 scroll-mt-24"
    >
      {/* Right-Side Warm Candlelit Table Backdrop reaching cleanly under top & bottom waves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-right opacity-55"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=85')",
          filter: "blur(2.5px) sepia(0.32) brightness(0.72) contrast(1.08)",
          maskImage:
            "linear-gradient(to left, rgba(0,0,0,0.96) 10%, rgba(0,0,0,0.5) 45%, rgba(0,0,0,0) 78%)",
          WebkitMaskImage:
            "linear-gradient(to left, rgba(0,0,0,0.96) 10%, rgba(0,0,0,0.5) 45%, rgba(0,0,0,0) 78%)",
        }}
      />

      {/* Left-Edge Candle Spark & Warm Ambient Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 2% 24%, rgba(255,214,120,0.42) 0%, rgba(235,172,72,0.14) 10%, transparent 22%), radial-gradient(circle at 92% 48%, rgba(244,186,88,0.22) 0%, transparent 26%), linear-gradient(90deg, rgba(11,6,3,0.96) 0%, rgba(11,6,3,0.88) 48%, rgba(11,6,3,0.35) 100%)",
        }}
      />

      {/* Top Sweeping Metallic Gold Wave — GallerySection parchment above curve, transparent below so candlelit photo reaches ribbon */}
      <div className="pointer-events-none relative z-20 w-full overflow-hidden leading-none bg-transparent -mt-[1px]">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="w-full h-9 sm:h-12 md:h-14 block"
        >
          <defs>
            <linearGradient id="galleryBottomBridge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F6DFC0" />
              <stop offset="48%" stopColor="#FDF1DF" />
              <stop offset="100%" stopColor="#F4D8B3" />
            </linearGradient>
            <linearGradient id="resTopRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFF7DC" />
              <stop offset="22%" stopColor="#D79E49" />
              <stop offset="52%" stopColor="#FCE7B2" />
              <stop offset="80%" stopColor="#C88B36" />
              <stop offset="100%" stopColor="#FFEFA8" />
            </linearGradient>
            <filter id="resTopGlow" x="-5%" y="-50%" width="110%" height="200%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d="M0,0 L1440,0 L1440,40 C1330,18 1180,12 980,30 C640,62 280,66 0,18 Z"
            fill="url(#galleryBottomBridge)"
          />
          <path
            d="M0,14 C280,62 640,58 980,26 C1180,8 1330,14 1440,36 L1440,43 C1330,21 1180,15 980,33 C640,65 280,69 0,21 Z"
            fill="url(#resTopRibbon)"
            filter="url(#resTopGlow)"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-6 sm:pt-10 pb-10 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT: Editorial Title Stack */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 text-left"
          >
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.34em] text-[#E6BC6E] font-medium block mb-2.5">
              Reservation
            </span>

            <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-[3.1rem] text-[#FFF9F0] font-normal leading-tight mb-2.5">
              Book Your Table
            </h2>

            <p className="text-[#DFD4C2]/85 font-light text-xs sm:text-[14px] leading-relaxed max-w-sm">
              Reserve your table for an unforgettable dining experience.
            </p>

            {/* Tiny Gold Dot + Fading Hairline Accent */}
            <div className="flex items-center gap-1.5 mt-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E6BC6E]" />
              <span className="h-[1px] w-20 bg-gradient-to-r from-[#E6BC6E]/80 to-transparent" />
            </div>
          </motion.div>

          {/* RIGHT: Translucent Dark Glass Gold-Bordered Booking Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8"
          >
            <div className="rounded-2xl border border-[#D6A656]/45 bg-[#150D07]/75 backdrop-blur-md p-4 sm:p-6 shadow-[0_18px_44px_rgba(0,0,0,0.65),0_0_24px_rgba(214,166,86,0.12)]">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="reservation-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-3 sm:space-y-3.5"
                  >
                    {/* Row 1: Your Name & Your Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
                      <div className="relative flex items-center rounded-xl border border-[#D6A656]/35 focus-within:border-[#E6BC6E] bg-[#1E130B]/85 transition-colors">
                        <span className="pl-3.5 text-[#E6BC6E] shrink-0 pointer-events-none">
                          <User size={16} />
                        </span>
                        <input
                          type="text"
                          required
                          placeholder="Your Name"
                          aria-label="Your Name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-transparent px-3 py-3 text-xs sm:text-sm text-[#FFF8EE] placeholder-[#D2C3AF]/85 focus:outline-none"
                        />
                      </div>

                      <div className="relative flex items-center rounded-xl border border-[#D6A656]/35 focus-within:border-[#E6BC6E] bg-[#1E130B]/85 transition-colors">
                        <span className="pl-3.5 text-[#E6BC6E] shrink-0 pointer-events-none">
                          <Phone size={16} />
                        </span>
                        <input
                          type="tel"
                          required
                          placeholder="Your Phone"
                          aria-label="Your Phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-transparent px-3 py-3 text-xs sm:text-sm text-[#FFF8EE] placeholder-[#D2C3AF]/85 focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Row 2: Select Date & Select Time */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
                      <div className="relative flex items-center rounded-xl border border-[#D6A656]/35 focus-within:border-[#E6BC6E] bg-[#1E130B]/85 transition-colors">
                        <span className="pl-3.5 text-[#E6BC6E] shrink-0 pointer-events-none">
                          <Calendar size={16} />
                        </span>
                        <input
                          type={dateInputType}
                          required
                          placeholder="Select Date"
                          aria-label="Select Date"
                          value={formData.date}
                          onFocus={() => setDateInputType("date")}
                          onBlur={() => {
                            if (!formData.date) setDateInputType("text");
                          }}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className="w-full bg-transparent px-3 py-3 text-xs sm:text-sm text-[#FFF8EE] placeholder-[#D2C3AF]/85 focus:outline-none [color-scheme:dark]"
                        />
                      </div>

                      <div className="relative flex items-center rounded-xl border border-[#D6A656]/35 focus-within:border-[#E6BC6E] bg-[#1E130B]/85 transition-colors">
                        <span className="pl-3.5 text-[#E6BC6E] shrink-0 pointer-events-none">
                          <Clock size={16} />
                        </span>
                        <select
                          required
                          aria-label="Select Time"
                          value={formData.time}
                          onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                          className={`w-full appearance-none bg-transparent pl-3 pr-9 py-3 text-xs sm:text-sm focus:outline-none cursor-pointer ${
                            formData.time ? "text-[#FFF8EE]" : "text-[#D2C3AF]/85"
                          }`}
                        >
                          <option value="" disabled className="bg-[#1B110A] text-[#D2C3AF]">
                            Select Time
                          </option>
                          <option value="12:30 PM" className="bg-[#1B110A] text-[#FFF8EE]">
                            12:30 PM (Lunch)
                          </option>
                          <option value="01:30 PM" className="bg-[#1B110A] text-[#FFF8EE]">
                            01:30 PM (Lunch)
                          </option>
                          <option value="06:30 PM" className="bg-[#1B110A] text-[#FFF8EE]">
                            06:30 PM (Dinner)
                          </option>
                          <option value="07:30 PM" className="bg-[#1B110A] text-[#FFF8EE]">
                            07:30 PM (Dinner)
                          </option>
                          <option value="08:30 PM" className="bg-[#1B110A] text-[#FFF8EE]">
                            08:30 PM (Dinner)
                          </option>
                          <option value="09:30 PM" className="bg-[#1B110A] text-[#FFF8EE]">
                            09:30 PM (Late Dinner)
                          </option>
                        </select>
                        <ChevronDown
                          size={15}
                          className="absolute right-3.5 text-[#E6BC6E] pointer-events-none"
                        />
                      </div>
                    </div>

                    {/* Row 3: Guests Dropdown + Book Now Gold Button */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-3.5 items-stretch">
                      <div className="sm:col-span-7 relative flex items-center rounded-xl border border-[#D6A656]/35 focus-within:border-[#E6BC6E] bg-[#1E130B]/85 transition-colors">
                        <span className="pl-3.5 text-[#E6BC6E] shrink-0 pointer-events-none">
                          <Users size={16} />
                        </span>
                        <select
                          aria-label="Number of Guests"
                          value={formData.guests}
                          onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                          className="w-full appearance-none bg-transparent pl-3 pr-9 py-3 text-xs sm:text-sm text-[#FFF8EE] focus:outline-none cursor-pointer"
                        >
                          <option value="1" className="bg-[#1B110A] text-[#FFF8EE]">
                            1 Guest (Solo)
                          </option>
                          <option value="2" className="bg-[#1B110A] text-[#FFF8EE]">
                            2 Guests
                          </option>
                          <option value="4" className="bg-[#1B110A] text-[#FFF8EE]">
                            4 Guests
                          </option>
                          <option value="6" className="bg-[#1B110A] text-[#FFF8EE]">
                            6 Guests
                          </option>
                          <option value="8+" className="bg-[#1B110A] text-[#FFF8EE]">
                            8+ Guests (Private Table)
                          </option>
                        </select>
                        <ChevronDown
                          size={15}
                          className="absolute right-3.5 text-[#E6BC6E] pointer-events-none"
                        />
                      </div>

                      <div className="sm:col-span-5 flex">
                        <button
                          type="submit"
                          disabled={loading}
                          className="group w-full rounded-xl bg-gradient-to-b from-[#F9E3B3] via-[#DFB062] to-[#C28A38] text-[#1A1008] font-semibold text-xs sm:text-sm px-6 py-3 shadow-[0_10px_26px_rgba(214,166,86,0.38)] hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-3 cursor-pointer border border-[#FFF1CE]/80 whitespace-nowrap"
                        >
                          {loading ? (
                            <span className="flex items-center gap-2">
                              <span className="w-4 h-4 border-2 border-[#1A1008] border-t-transparent rounded-full animate-spin" />
                              <span>Booking...</span>
                            </span>
                          ) : (
                            <>
                              <span>Book Now</span>
                              <span className="w-6 h-6 rounded-full bg-[#1A1008] text-[#F9E3B3] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                                <ArrowRight size={13} />
                              </span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="reservation-success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    className="text-center py-6 px-3"
                  >
                    <div className="inline-flex p-3 bg-[#1E130B] text-[#E6BC6E] rounded-full mb-3 border border-[#D6A656]/50">
                      <CheckCircle2 size={34} />
                    </div>
                    <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[#FFF9F0] mb-2">
                      Thank You, {formData.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#DFD4C2]/85 max-w-md mx-auto mb-5 leading-relaxed">
                      Your table request for <strong className="text-[#E6BC6E]">{formData.guests} guests</strong> on{" "}
                      <strong className="text-[#E6BC6E]">{formData.date || "Today"}</strong> at{" "}
                      <strong className="text-[#E6BC6E]">{formData.time || "Evening"}</strong> has been simulated.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="rounded-full bg-gradient-to-b from-[#F9E3B3] via-[#DFB062] to-[#C28A38] text-[#1A1008] font-semibold text-xs px-5 py-2.5 cursor-pointer"
                      >
                        Book Another Table
                      </button>
                      <a
                        href={`tel:${RESTAURANT_INFO.phone}`}
                        className="rounded-full border border-[#D6A656]/65 text-[#FFF9F0] hover:bg-[#D6A656]/20 text-xs px-5 py-2.5 transition-colors"
                      >
                        Call {RESTAURANT_INFO.phone}
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Sweeping Dual-Ribbon Molten Gold Wave — transparent above so candlelit photo reaches ribbon directly */}
      <div className="pointer-events-none relative z-20 w-full overflow-hidden leading-none bg-transparent -mb-[1px]">
        <svg
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          className="w-full h-11 sm:h-14 md:h-16 block"
        >
          <defs>
            <linearGradient id="locTopParchmentBridge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F6DFC0" />
              <stop offset="48%" stopColor="#FDF1DF" />
              <stop offset="100%" stopColor="#F4D8B3" />
            </linearGradient>
            <linearGradient id="resMoltenGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFEFA8" />
              <stop offset="22%" stopColor="#D79E49" />
              <stop offset="52%" stopColor="#FCE7B2" />
              <stop offset="78%" stopColor="#C88B36" />
              <stop offset="100%" stopColor="#FFF5D4" />
            </linearGradient>
            <filter id="resGoldGlow" x="-5%" y="-50%" width="110%" height="200%">
              <feGaussianBlur stdDeviation="2.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Area below wave matches LocationContactSection horizontal gradient 1:1 */}
          <path
            d="M0,26 C240,70 520,28 840,54 C1120,76 1300,56 1440,22 L1440,84 L0,84 Z"
            fill="url(#locTopParchmentBridge)"
          />
          {/* Secondary warm metallic ribbon swirl */}
          <path
            d="M0,34 C240,78 520,36 840,62 C1120,84 1300,64 1440,30"
            fill="none"
            stroke="#C88B36"
            strokeWidth="2.5"
            opacity="0.55"
          />
          {/* Main glowing champagne-gold ribbon wave */}
          <path
            d="M0,22 C240,66 520,24 840,50 C1120,72 1300,52 1440,18 L1440,26 C1300,60 1120,80 840,58 C520,32 240,74 0,30 Z"
            fill="url(#resMoltenGold)"
            filter="url(#resGoldGlow)"
          />
          {/* Specular white-gold thread */}
          <path
            d="M0,25 C240,69 520,27 840,53 C1120,75 1300,55 1440,21"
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
