import { Clock, ExternalLink, Globe, MapPin, Navigation, Phone } from "lucide-react";
import { RESTAURANT_INFO } from "../data/restaurantData";

export function LocationContactSection() {
  const mapsUrl = "https://maps.google.com/?q=The+Centaurus+Mall+Islamabad";

  return (
    <section
      id="contact"
      className="relative overflow-hidden text-[#21150C] pt-10 sm:pt-14 pb-0 scroll-mt-20"
      style={{
        background:
          "linear-gradient(90deg, #F6DFC0 0%, #FDF1DF 48%, #F4D8B3 100%)",
      }}
    >
      {/* Ambient Warm Champagne-Gold Radial Glows faded smoothly away from top & bottom edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 18% 50%, rgba(223,176,98,0.24) 0%, transparent 40%), radial-gradient(circle at 82% 48%, rgba(206,150,67,0.20) 0%, transparent 36%)",
          maskImage: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 20%, rgba(0,0,0,1) 80%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 20%, rgba(0,0,0,1) 80%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Corner Botanical Olive-Gold Leaf Sprigs matching Our Story & Our Menu */}
      <svg
        viewBox="0 0 120 170"
        className="pointer-events-none absolute left-0 top-2 w-20 sm:w-28 text-[#86683B]/55 z-0"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M-4 12 C24 38 50 66 78 112" stroke="#6D5128" strokeWidth="1.8" fill="none" />
        <path d="M18 32 C34 20 52 24 48 42 C34 46 22 40 18 32 Z" />
        <path d="M16 54 C0 64 -4 82 14 84 C26 74 26 60 16 54 Z" />
        <path d="M44 64 C64 52 80 60 74 78 C58 80 46 72 44 64 Z" />
        <path d="M44 86 C26 98 24 116 42 116 C54 106 54 92 44 86 Z" />
      </svg>

      <svg
        viewBox="0 0 120 150"
        className="pointer-events-none absolute right-0 bottom-12 w-20 sm:w-28 text-[#86683B]/55 z-0"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M124 140 C96 110 72 78 48 32" stroke="#6D5128" strokeWidth="1.8" fill="none" />
        <path d="M98 110 C116 100 118 80 100 78 C88 90 88 104 98 110 Z" />
        <path d="M84 94 C64 104 52 94 58 76 C74 76 86 84 84 94 Z" />
        <path d="M70 68 C88 56 90 38 72 38 C60 50 60 62 70 68 Z" />
      </svg>

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pb-8 sm:pb-12">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-12">
          <div className="flex items-center justify-center gap-3 sm:gap-5 mb-2">
            <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#B98D57]" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#7A512B] font-semibold">
              Find &amp; Connect
            </span>
            <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#B98D57]" />
          </div>

          <h2 className="font-serif-luxury text-4xl sm:text-5xl md:text-[3.35rem] font-normal leading-tight mb-2.5">
            <span className="text-[#1D120A]">Location </span>
            <span className="italic text-[#9E6320]">&amp; Contact</span>
          </h2>

          <p className="text-[#4A3728] font-normal text-xs sm:text-[14.5px] leading-relaxed mb-4">
            Visit us at the architectural landmark of Islamabad for an unforgettable dining experience.
          </p>

          <div className="flex items-center justify-center gap-2">
            <span className="h-[1px] w-24 bg-gradient-to-r from-transparent to-[#B98D57]/80" />
            <span className="text-[#9E6320] text-xs" aria-hidden="true">
              ✦
            </span>
            <span className="h-[1px] w-24 bg-gradient-to-l from-transparent to-[#B98D57]/80" />
          </div>
        </div>

        {/* Two-Column Split: Gold-Bordered Warm Champagne Info Panel + Gold-Framed Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* LEFT: Champagne-Gold Framed Info Card */}
          <div className="lg:col-span-5 rounded-2xl border border-[#C99648]/85 bg-gradient-to-b from-[#FFFDF9] via-[#FCF2E1] to-[#F4DFBE] p-5 sm:p-8 shadow-[0_16px_40px_rgba(120,76,22,0.16),0_0_0_1px_rgba(255,248,230,0.8)_inset] flex flex-col justify-between">
            <div>
              {/* Card Header */}
              <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#B98D57]/85" />
                  <span className="text-[10px] uppercase tracking-[0.28em] text-[#7A512B] font-semibold">
                    Our Location
                  </span>
                  <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#B98D57]/85" />
                </div>

                <h3 className="font-serif-luxury text-2xl sm:text-[1.85rem] font-normal leading-snug">
                  <span className="text-[#1D120A]">La Terrazza </span>
                  <span className="italic text-[#9E6320]">Café &amp; Restaurant</span>
                </h3>

                <div className="flex items-center justify-center gap-1.5 mt-3">
                  <span className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#B98D57]/60" />
                  <span className="w-1 h-1 rounded-full bg-[#9E6320]" />
                  <span className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#B98D57]/60" />
                </div>
              </div>

              {/* Contact Detail Rows */}
              <div className="space-y-4 sm:space-y-5 mb-6">
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-full border border-[#EAC374] bg-gradient-to-br from-[#2B1B10] to-[#140B05] flex items-center justify-center text-[#F6DA9D] shrink-0 shadow-[0_4px_12px_rgba(33,21,12,0.25)]">
                    <MapPin size={17} />
                  </span>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[#8E5922] mb-1">
                      Address
                    </h4>
                    <p className="text-xs sm:text-[13px] text-[#3B2A1C] leading-relaxed font-medium">
                      {RESTAURANT_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-full border border-[#EAC374] bg-gradient-to-br from-[#2B1B10] to-[#140B05] flex items-center justify-center text-[#F6DA9D] shrink-0 shadow-[0_4px_12px_rgba(33,21,12,0.25)]">
                    <Phone size={17} />
                  </span>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[#8E5922] mb-1">
                      Phone
                    </h4>
                    <a
                      href={`tel:${RESTAURANT_INFO.phone}`}
                      className="text-xs sm:text-[13px] text-[#1D120A] hover:text-[#9E6320] transition-colors font-semibold"
                    >
                      {RESTAURANT_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-full border border-[#EAC374] bg-gradient-to-br from-[#2B1B10] to-[#140B05] flex items-center justify-center text-[#F6DA9D] shrink-0 shadow-[0_4px_12px_rgba(33,21,12,0.25)]">
                    <Globe size={17} />
                  </span>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[#8E5922] mb-1">
                      Website
                    </h4>
                    <a
                      href={RESTAURANT_INFO.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-[13px] text-[#1D120A] hover:text-[#9E6320] transition-colors inline-flex items-center gap-1.5 font-semibold"
                    >
                      <span>laterrazza.cafe</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Ornamental Gold Divider */}
              <div className="flex items-center justify-center gap-2 my-4">
                <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C99648]/55" />
                <span className="text-[#9E6320] text-xs" aria-hidden="true">
                  ✦
                </span>
                <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C99648]/55" />
              </div>

              {/* Opening Hours Row */}
              <div className="flex items-start gap-3.5 mb-6">
                <span className="w-10 h-10 rounded-full border border-[#EAC374] bg-gradient-to-br from-[#2B1B10] to-[#140B05] flex items-center justify-center text-[#F6DA9D] shrink-0 shadow-[0_4px_12px_rgba(33,21,12,0.25)]">
                  <Clock size={17} />
                </span>
                <div className="flex-1">
                  <h4 className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[#8E5922] mb-2">
                    Opening Hours
                  </h4>
                  <div className="space-y-1.5">
                    {RESTAURANT_INFO.hours.map((h, idx) => (
                      <div
                        key={idx}
                        className="flex flex-wrap justify-between gap-2 text-xs text-[#4A3728]"
                      >
                        <span>{h.days}</span>
                        <span className="font-semibold text-[#1D120A] tabular-nums">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Dual Action Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={`tel:${RESTAURANT_INFO.phone}`}
                className="rounded-full bg-gradient-to-b from-[#F9E3B3] via-[#DFB062] to-[#C28A38] text-[#1A1008] hover:brightness-105 text-[11px] uppercase tracking-[0.14em] py-3 px-4 font-semibold shadow-[0_8px_22px_rgba(190,132,46,0.35)] border border-[#FFF1CE]/80 flex items-center justify-center gap-2 transition-all whitespace-nowrap"
              >
                <Phone size={14} />
                <span>Call Restaurant</span>
              </a>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#C28A38] bg-[#FFF8EB]/85 hover:bg-[#F3DFBC] text-[#1D120A] text-[11px] uppercase tracking-[0.14em] py-3 px-4 font-semibold flex items-center justify-center gap-2 transition-all whitespace-nowrap"
              >
                <Navigation size={14} className="text-[#9E6320]" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* RIGHT: Gold-Framed Interactive Map */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border-2 border-[#C99648]/85 shadow-[0_16px_40px_rgba(120,76,22,0.18)] min-h-[380px] sm:min-h-[440px] lg:min-h-full relative bg-[#EFE0C7]">
            <iframe
              title="La Terrazza Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3318.812481691355!2d73.047884!3d33.707641!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfbc12f12345%3A0xabcdef123456789!2sThe%20Centaurus%20Mall!5e0!3m2!1sen!2s!4v1650000000000!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "420px" }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-4 left-4 rounded-full bg-white/95 hover:bg-white text-[#1E140B] text-xs font-semibold px-4 py-2 shadow-lg inline-flex items-center gap-1.5 transition-transform hover:scale-105"
            >
              <span>Open in Maps</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>

        {/* Bottom Centered Google Maps Action Link */}
        <div className="mt-8 sm:mt-10 flex items-center justify-center gap-3">
          <span className="hidden sm:inline-block h-[1px] w-14 bg-gradient-to-r from-transparent to-[#B98D57]/80" />
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#7A512B] hover:text-[#1D120A] font-semibold transition-colors"
          >
            <span>Get Directions on Google Maps</span>
            <span className="w-8 h-8 rounded-full border border-[#EAC374] bg-gradient-to-br from-[#2B1B10] to-[#140B05] text-[#F6DA9D] flex items-center justify-center group-hover:scale-105 transition-transform shadow-[0_4px_10px_rgba(33,21,12,0.25)]">
              <Navigation size={13} />
            </span>
          </a>
          <span className="hidden sm:inline-block h-[1px] w-14 bg-gradient-to-l from-transparent to-[#B98D57]/80" />
        </div>
      </div>

      {/* Bottom Sweeping Molten Gold Ribbon Wave — transparent above so parchment extends to ribbon, transitioning cleanly into Footer (#0B0704) */}
      <div className="pointer-events-none relative z-20 w-full overflow-hidden leading-none bg-transparent -mb-[1px]">
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="w-full h-11 sm:h-14 md:h-16 block"
        >
          <defs>
            <linearGradient id="locBottomGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFEFA8" />
              <stop offset="25%" stopColor="#D79E49" />
              <stop offset="52%" stopColor="#FCE7B2" />
              <stop offset="80%" stopColor="#C88B36" />
              <stop offset="100%" stopColor="#FFF5D4" />
            </linearGradient>
            <filter id="locGoldGlow" x="-5%" y="-50%" width="110%" height="200%">
              <feGaussianBlur stdDeviation="2.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d="M0,22 C240,68 540,26 860,52 C1140,74 1310,54 1440,20 L1440,80 L0,80 Z"
            fill="#0B0704"
          />
          <path
            d="M0,18 C240,64 540,22 860,48 C1140,70 1310,50 1440,16 L1440,24 C1310,58 1140,78 860,56 C540,30 240,72 0,26 Z"
            fill="url(#locBottomGold)"
            filter="url(#locGoldGlow)"
          />
        </svg>
      </div>
    </section>
  );
}
