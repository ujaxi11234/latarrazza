import { useState, useEffect } from 'react';
import { Menu, X, CalendarDays, ShoppingBag, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { useCart } from '../context/CartContext';

interface NavbarProps {
  onReserveClick: () => void;
  onOrderOnlineClick: () => void;
}

export function BrandArchLogo({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer arch */}
      <path
        d="M8 33V17C8 8.71573 14.7157 2 23 2H25C33.2843 2 40 8.71573 40 17V33"
        stroke="url(#archGold)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Middle arch */}
      <path
        d="M13 33V17.5C13 11.701 17.701 7 23.5 7H24.5C30.299 7 35 11.701 35 17.5V33"
        stroke="url(#archGold)"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Inner arch */}
      <path
        d="M18 33V18C18 14.6863 20.6863 12 24 12C27.3137 12 30 14.6863 30 18V33"
        stroke="url(#archGold)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Center vertical pillar accent */}
      <path
        d="M24 16V33"
        stroke="url(#archGold)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="archGold" x1="8" y1="2" x2="40" y2="33" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5D99E" />
          <stop offset="0.5" stopColor="#D6A656" />
          <stop offset="1" stopColor="#B88435" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Navbar({ onReserveClick, onOrderOnlineClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('Home');
  const { cartCount, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Our Story', href: '#story' },
    { name: 'Menu', href: '#menu' },
    { name: 'Experience', href: '#experience' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#17110C]/95 backdrop-blur-md shadow-lg py-3 border-b border-[#D6A656]/25'
            : 'bg-gradient-to-b from-[#0C0806]/85 via-[#0C0806]/45 to-transparent py-4 md:py-5'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          {/* LEFT: Arch Emblem + Stacked Brand Wordmark */}
          <a
            href="#home"
            onClick={() => setActiveNav('Home')}
            className="flex flex-col items-center group shrink-0"
          >
            <BrandArchLogo className="w-8 h-6 sm:w-9 sm:h-7 mb-0.5 transition-transform duration-300 group-hover:scale-105" />
            <span className="font-serif-luxury text-base sm:text-lg lg:text-xl tracking-[0.18em] text-[#FFFDF9] font-normal whitespace-nowrap leading-none">
              LA TERRAZZA
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.16em] text-[#D8CBB8]/90 font-light mt-0.5 whitespace-nowrap">
              Café &amp; Restaurant
            </span>
          </a>

          {/* CENTER: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
            {navLinks.map((link) => {
              const isActive = activeNav === link.name;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setActiveNav(link.name)}
                  className={`relative text-[13px] tracking-wide font-normal transition-colors py-1.5 whitespace-nowrap ${
                    isActive
                      ? 'text-[#E7BA6D] font-medium'
                      : 'text-[#F3ECE1]/90 hover:text-[#E7BA6D]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-[#F5D99E] via-[#D6A656] to-[#F5D99E] shadow-[0_0_8px_rgba(231,186,109,0.85)]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* RIGHT: Cart & Reserve a Table Pill */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full text-[#F3ECE1] hover:text-[#E7BA6D] bg-[#1C140E]/65 backdrop-blur-sm border border-[#D6A656]/45 hover:border-[#E7BA6D] transition-all"
              aria-label="Shopping Cart"
            >
              <ShoppingBag size={16} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#D6A656] text-[#1A120C] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-sm">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={onReserveClick}
              className="rounded-full border border-[#D6A656]/70 bg-[#1B130D]/60 hover:bg-[#D6A656]/20 backdrop-blur-sm text-[#FFF9EE] text-xs tracking-wide px-5 py-2.5 transition-all duration-300 shadow-[0_0_18px_rgba(214,166,86,0.18)] font-medium flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <CalendarDays size={15} className="text-[#E7BA6D]" />
              <span>Reserve a Table</span>
            </button>
          </div>

          {/* MOBILE RIGHT CONTROLS */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-full text-[#FFFDF9] bg-[#1C140E]/70 border border-[#D6A656]/55"
              aria-label="Shopping Cart"
            >
              <ShoppingBag size={17} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#D6A656] text-[#1A120C] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#FFFDF9] p-1.5 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE NAVIGATION PANEL */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-35 bg-[#17110C] text-[#F7F2E9] pt-24 px-6 pb-10 flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-4 text-center">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#D6A656]">
                The Centaurus Mall • Islamabad
              </span>
              <div className="h-[1px] bg-[#D6A656]/30 w-16 mx-auto" />
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    setActiveNav(link.name);
                    setMobileMenuOpen(false);
                  }}
                  className="font-serif-luxury text-2xl text-[#F7F2E9] hover:text-[#E7BA6D] transition-colors tracking-wide py-1.5"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#menu"
                onClick={() => {
                  setActiveNav('Menu');
                  setMobileMenuOpen(false);
                  onOrderOnlineClick();
                }}
                className="font-serif-luxury text-2xl text-[#E7BA6D] hover:text-white transition-colors tracking-wide py-1.5"
              >
                Order Online
              </a>
            </div>

            <div className="flex flex-col gap-3 mt-6 pt-6 border-t border-[#D6A656]/25">
              <a
                href={`tel:${RESTAURANT_INFO.phone}`}
                className="flex items-center justify-center gap-2 text-xs text-[#E9DDCB] py-1 font-medium"
              >
                <Phone size={14} className="text-[#D6A656]" />
                <span>{RESTAURANT_INFO.phone}</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onReserveClick();
                }}
                className="w-full rounded-full bg-gradient-to-r from-[#F6DCAA] via-[#DFB062] to-[#C68F3C] text-[#22160D] text-xs uppercase tracking-[0.2em] py-3.5 font-semibold shadow-md flex items-center justify-center gap-2"
              >
                <CalendarDays size={15} />
                <span>Reserve a Table</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
