import { RESTAURANT_INFO } from "../data/restaurantData";
import { Phone, MapPin, Globe, Heart } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  // Generate 16 subtle falling water droplets with randomized horizontal positions and speeds
  const waterDrops = [
    { left: "4%", duration: "5s", delay: "0s", height: "16px" },
    { left: "12%", duration: "6.5s", delay: "1.2s", height: "20px" },
    { left: "20%", duration: "4.5s", delay: "0.4s", height: "14px" },
    { left: "31%", duration: "7s", delay: "2.1s", height: "22px" },
    { left: "38%", duration: "5.5s", delay: "0.8s", height: "18px" },
    { left: "47%", duration: "6s", delay: "1.5s", height: "16px" },
    { left: "56%", duration: "4.8s", delay: "0.2s", height: "15px" },
    { left: "64%", duration: "6.2s", delay: "1.8s", height: "21px" },
    { left: "72%", duration: "5.2s", delay: "0.9s", height: "19px" },
    { left: "81%", duration: "7.5s", delay: "2.4s", height: "17px" },
    { left: "88%", duration: "4.9s", delay: "0.5s", height: "13px" },
    { left: "95%", duration: "6.8s", delay: "1.1s", height: "20px" },
  ];

  return (
    <footer className="bg-[#0B0704] text-[#F7F2E9] pt-16 sm:pt-20 pb-12 relative overflow-hidden">
      {/* Slow falling water / rain background animation container */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {waterDrops.map((drop, idx) => (
          <div
            key={idx}
            className="water-drop"
            style={{
              left: drop.left,
              animationDuration: drop.duration,
              animationDelay: drop.delay,
              height: drop.height,
              top: "-25px",
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="font-serif-luxury text-2xl md:text-3xl tracking-widest text-[#F7F2E9] font-bold">
              LA TERRAZZA
            </h3>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C4A16A] block font-semibold">
              Café & Restaurant
            </span>
            <p className="text-[#E9DDCB]/80 font-light text-xs md:text-sm leading-relaxed">
              An elevated dining experience overlooking Islamabad at The Centaurus Mall. Savor fine steaks, Mediterranean delights, and artisan coffee.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C4A16A] mb-6">
              Navigation
            </h4>
            <ul className="space-y-3 text-xs uppercase tracking-wider">
              <li>
                <a href="#home" className="text-[#E9DDCB]/80 hover:text-white transition-colors">Home</a>
              </li>
              <li>
                <a href="#story" className="text-[#E9DDCB]/80 hover:text-white transition-colors">Our Story</a>
              </li>
              <li>
                <a href="#experience" className="text-[#E9DDCB]/80 hover:text-white transition-colors">Experience</a>
              </li>
              <li>
                <a href="#menu" className="text-[#E9DDCB]/80 hover:text-white transition-colors">Signature Menu</a>
              </li>
              <li>
                <a href="#gallery" className="text-[#E9DDCB]/80 hover:text-white transition-colors">Gallery</a>
              </li>
              <li>
                <a href="#reservations" className="text-[#E9DDCB]/80 hover:text-white transition-colors">Reservations</a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C4A16A] mb-6">
              Contact Us
            </h4>
            <ul className="space-y-4 text-xs text-[#E9DDCB]/80">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#C4A16A] shrink-0 mt-0.5" />
                <span>{RESTAURANT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#C4A16A] shrink-0" />
                <a href={`tel:${RESTAURANT_INFO.phone}`} className="hover:text-white transition-colors">
                  {RESTAURANT_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Globe size={16} className="text-[#C4A16A] shrink-0" />
                <a href={RESTAURANT_INFO.website} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  laterrazza.cafe
                </a>
              </li>
            </ul>
          </div>

          {/* Hours & Dress Code */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C4A16A] mb-6">
              Operating Hours
            </h4>
            <div className="space-y-3 text-xs text-[#E9DDCB]/80 mb-6">
              {RESTAURANT_INFO.hours.map((h, i) => (
                <div key={i}>
                  <p className="font-medium text-white">{h.days}</p>
                  <p>{h.time}</p>
                </div>
              ))}
            </div>
            <div className="pt-2">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#C4A16A] block mb-2 font-semibold">
                Dress Code
              </span>
              <p className="text-xs text-[#E9DDCB]/80">Smart Casual / Elegant Attire Recommended</p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#C4A16A]/30 flex flex-col sm:flex-row items-center justify-between text-xs text-[#E9DDCB]/70">
          <p>© {currentYear} La Terrazza Café & Restaurant. All rights reserved.</p>
          <p className="flex items-center gap-1 mt-4 sm:mt-0">
            <span>Crafted with</span>
            <Heart size={12} className="text-[#C4A16A] fill-[#C4A16A]" />
            <span>for Islamabad Fine Dining</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
