import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MENU_CATEGORIES, MENU_ITEMS } from "../data/restaurantData";
import {
  ArrowRight,
  ChevronUp,
  Coffee,
  Crown,
  Flame,
  Leaf,
  Pizza,
  Search,
  ShoppingBag,
  Soup,
  Sparkles,
  UtensilsCrossed,
  Wine,
} from "lucide-react";
import { useCart } from "../context/CartContext";

interface MenuSectionProps {
  externalOpenTrigger?: number;
  externalCategory?: string;
}

function getCategoryIcon(category: string) {
  switch (category) {
    case "All":
      return <Crown size={13} />;
    case "Starters":
      return <Leaf size={13} />;
    case "Soups & Salads":
      return <Soup size={13} />;
    case "Steaks":
      return <Flame size={13} />;
    case "Main Course":
      return <UtensilsCrossed size={13} />;
    case "Mediterranean":
      return <Sparkles size={13} />;
    case "Pan Asian":
      return <UtensilsCrossed size={13} />;
    case "Pizza":
      return <Pizza size={13} />;
    case "Desserts":
      return <Crown size={13} />;
    case "Beverages":
      return <Wine size={13} />;
    case "Coffee":
      return <Coffee size={13} />;
    default:
      return <UtensilsCrossed size={13} />;
  }
}

export function MenuSection({
  externalOpenTrigger = 0,
  externalCategory = "All",
}: MenuSectionProps) {
  const [isFullMenuOpen, setIsFullMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const { addToCart } = useCart();
  const fullMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (externalOpenTrigger > 0) {
      setIsFullMenuOpen(true);
      setSelectedCategory(externalCategory || "All");
      setTimeout(() => {
        fullMenuRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }
  }, [externalOpenTrigger, externalCategory]);

  const openFullMenuWithCategory = (category: string) => {
    setSelectedCategory(category);
    setIsFullMenuOpen(true);
    setTimeout(() => {
      fullMenuRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  };

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const highlightLinks = [
    {
      label: "Classic Favorites",
      category: "All",
      icon: <Crown size={16} className="text-[#4B2F16]" />,
    },
    {
      label: "Mediterranean",
      category: "Mediterranean",
      icon: <Flame size={16} className="text-[#4B2F16]" />,
    },
    {
      label: "Continental",
      category: "Main Course",
      icon: <UtensilsCrossed size={16} className="text-[#4B2F16]" />,
    },
    {
      label: "Desserts & More",
      category: "Desserts",
      icon: <Sparkles size={16} className="text-[#4B2F16]" />,
    },
  ];

  return (
    <section id="menu" className="relative overflow-hidden text-[#21150C] scroll-mt-20">
      {/* =====================================================================
          1. OUR MENU — "A Taste of Luxury" Champagne Parchment Showcase Banner
         ===================================================================== */}
      <div
        className="relative overflow-hidden py-7 sm:py-9 lg:py-10"
        style={{
          background:
            "linear-gradient(90deg, #F7E3C6 0%, #FDF1DF 46%, #F8E2C5 78%, #F1D3AE 100%)",
        }}
      >
        {/* Left Watercolor Botanical Leaves */}
        <svg
          viewBox="0 0 110 260"
          className="pointer-events-none absolute -left-3 sm:left-0 bottom-0 w-16 sm:w-24 lg:w-28 h-48 sm:h-60 text-[#7F834E]/65 z-0"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M10 258 C24 202 38 148 76 92" stroke="#6E703F" strokeWidth="1.6" fill="none" />
          <path d="M22 212 C6 202 2 186 14 176 C26 186 30 202 22 212 Z" />
          <path d="M36 184 C52 174 62 182 58 198 C44 200 34 194 36 184 Z" />
          <path d="M38 158 C20 148 18 130 32 122 C44 134 46 148 38 158 Z" />
          <path d="M54 132 C70 120 82 128 78 144 C64 146 54 140 54 132 Z" />
          <path d="M62 106 C48 94 50 76 64 72 C74 84 72 98 62 106 Z" />
        </svg>

        {/* Right Watercolor Olive Leaves */}
        <svg
          viewBox="0 0 120 260"
          className="pointer-events-none absolute -right-3 sm:right-0 bottom-2 w-16 sm:w-24 lg:w-28 h-48 sm:h-60 text-[#86683B]/70 z-0"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M104 252 C88 198 74 142 36 86" stroke="#6D5128" strokeWidth="1.6" fill="none" />
          <path d="M90 212 C108 202 112 184 98 174 C86 186 82 202 90 212 Z" />
          <path d="M74 184 C58 174 48 182 52 198 C66 200 76 194 74 184 Z" />
          <path d="M74 156 C92 146 94 128 80 120 C68 132 66 148 74 156 Z" />
          <path d="M56 128 C40 116 28 124 32 140 C46 142 56 136 56 128 Z" />
          <path d="M50 100 C64 88 62 70 48 66 C38 78 40 94 50 100 Z" />
        </svg>

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* LEFT: Editorial Title + Description + View Full Menu Gold Pill */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-4 text-left"
            >
              <div className="flex items-center gap-3.5 mb-2">
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#7A512B] font-semibold">
                  Our Menu
                </span>
                <span className="h-[1px] w-14 bg-[#B98D57]" />
              </div>

              <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-[3.15rem] leading-[1.03] text-[#1D120A] font-normal mb-3.5">
                A Taste
                <br />
                of Luxury
              </h2>

              <p className="text-[#4A3728] text-xs sm:text-[14px] leading-relaxed max-w-xs mb-5">
                Explore our carefully curated menu featuring the finest ingredients and signature dishes.
              </p>

              <button
                type="button"
                onClick={() => {
                  if (isFullMenuOpen) {
                    setIsFullMenuOpen(false);
                  } else {
                    openFullMenuWithCategory("All");
                  }
                }}
                className="group inline-flex items-center gap-3.5 rounded-full bg-gradient-to-b from-[#F9E3B3] via-[#DFB062] to-[#C28A38] text-[#1F150E] font-semibold text-xs sm:text-sm px-6 py-2.5 shadow-[0_8px_22px_rgba(206,150,67,0.42)] hover:brightness-105 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer border border-[#FFF1CE]/80"
              >
                <span>{isFullMenuOpen ? "Hide Full Menu" : "View Full Menu"}</span>
                <span className="w-6 h-6 rounded-full bg-[#1F150E] text-[#F9E3B3] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight size={13} />
                </span>
              </button>
            </motion.div>

            {/* CENTER: Gourmet Steak Platter Focal Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative">
                {/* Soft parchment shadow halo behind dark ceramic plate */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(82,48,18,0.22)_35%,transparent_72%)] blur-md"
                />
                <div className="relative w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] lg:w-[320px] lg:h-[320px] rounded-full overflow-hidden border-[6px] border-[#332116]/90 shadow-[0_22px_48px_rgba(64,38,14,0.34),0_0_0_2px_rgba(232,190,120,0.65)] bg-[#23160E]">
                  <img
                    src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=88"
                    alt="Signature Grilled Ribeye Steak Platter"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </motion.div>

            {/* RIGHT: Vertical Gold Hairline + 4 Circular-Icon Culinary Highlights */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3 flex items-center"
            >
              {/* Subtle vertical gold hairline with tiny central ring */}
              <div
                aria-hidden="true"
                className="hidden lg:flex flex-col items-center justify-center mr-6 h-52 shrink-0"
              >
                <span className="w-[1px] flex-1 bg-gradient-to-b from-transparent via-[#B98D57]/70 to-[#B98D57]" />
                <span className="my-1.5 w-2 h-2 rounded-full border border-[#B98D57] bg-[#FDF1DF]" />
                <span className="w-[1px] flex-1 bg-gradient-to-t from-transparent via-[#B98D57]/70 to-[#B98D57]" />
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-1 gap-3.5 sm:gap-4 w-full">
                {highlightLinks.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => openFullMenuWithCategory(item.category)}
                    className="group flex items-center gap-3.5 text-left py-1 px-1.5 rounded-full hover:bg-[#EED8B6]/55 transition-colors cursor-pointer"
                  >
                    <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFF6E3] to-[#ECC98F] border border-[#C89445]/80 shadow-[0_4px_10px_rgba(148,100,32,0.18)] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      {item.icon}
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium text-[#2A1B10] group-hover:text-[#8E561C] transition-colors">
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          2. EXPANDABLE FULL INTERACTIVE MENU (Styled identically to screenshot)
         ===================================================================== */}
      <AnimatePresence>
        {isFullMenuOpen && (
          <motion.div
            ref={fullMenuRef}
            id="full-menu-grid"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
            className="relative overflow-hidden border-t border-[#D6A656]/45 scroll-mt-24"
            style={{
              background:
                "linear-gradient(180deg, #FBF2E2 0%, #FDF7EC 50%, #F6E7CF 100%)",
            }}
          >
            {/* Left & Right Golden Olive Branches matching reference margin */}
            <svg
              viewBox="0 0 110 420"
              className="pointer-events-none hidden md:block absolute -left-2 top-8 w-20 lg:w-24 text-[#B68436]/55 z-0"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 400 C24 310 38 205 64 40" stroke="#9B6D26" strokeWidth="1.5" fill="none" />
              <path d="M22 330 C6 318 4 300 18 292 C30 302 32 320 22 330 Z" />
              <path d="M32 275 C50 264 56 274 52 290 C38 292 30 284 32 275 Z" />
              <path d="M38 220 C20 210 18 192 32 184 C44 196 46 210 38 220 Z" />
              <path d="M48 164 C66 152 74 162 70 178 C54 180 46 172 48 164 Z" />
              <path d="M56 108 C38 98 38 80 52 72 C62 84 64 98 56 108 Z" />
            </svg>
            <svg
              viewBox="0 0 110 420"
              className="pointer-events-none hidden md:block absolute -right-2 bottom-8 w-20 lg:w-24 text-[#B68436]/55 z-0"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M98 400 C86 310 72 205 46 40" stroke="#9B6D26" strokeWidth="1.5" fill="none" />
              <path d="M88 330 C104 318 106 300 92 292 C80 302 78 320 88 330 Z" />
              <path d="M78 275 C60 264 54 274 58 290 C72 292 80 284 78 275 Z" />
              <path d="M72 220 C90 210 92 192 78 184 C66 196 64 210 72 220 Z" />
              <path d="M62 164 C44 152 36 162 40 178 C56 180 64 172 62 164 Z" />
              <path d="M54 108 C72 98 72 80 58 72 C48 84 46 98 54 108 Z" />
            </svg>

            <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
              {/* Top Pill Category Bar + Pill Search Input */}
              <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-9 sm:mb-10">
                {/* Scrollable Category Pills */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-none">
                  {MENU_CATEGORIES.map((cat) => {
                    const isActive = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 inline-flex items-center gap-1.5 cursor-pointer ${
                          isActive
                            ? "bg-gradient-to-b from-[#F4D594] via-[#DCA650] to-[#BD8430] text-[#1D1209] font-semibold border border-[#FFF2CE]/80 shadow-[0_6px_16px_rgba(190,132,46,0.35)]"
                            : "bg-[#F4E5CE]/90 hover:bg-[#ECD6B5] text-[#3B2818] border border-[#DEC094]/80"
                        }`}
                      >
                        {getCategoryIcon(cat)}
                        <span>{cat}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Vertical Gold Separator + Rounded Pill Search Box */}
                <div className="flex items-center gap-3 shrink-0">
                  <span
                    aria-hidden="true"
                    className="hidden lg:inline-block w-[1px] h-7 bg-gradient-to-b from-transparent via-[#C2934C] to-transparent"
                  />
                  <div className="relative w-full lg:w-64">
                    <span className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-[#5E4632]">
                      <Search size={15} />
                    </span>
                    <input
                      type="text"
                      placeholder="Search dishes..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full rounded-full pl-9 pr-4 py-2 bg-[#F4E5CE]/90 border border-[#DEC094] shadow-inner text-xs text-[#24170E] placeholder-[#785F47] focus:outline-none focus:border-[#BD8430] transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* 3-Column Luxury Menu Cards Grid (2 columns mobile, 3 desktop) */}
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-7">
                {filteredItems.map((item) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    key={item.id}
                    className="group rounded-xl overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FCF3E4] to-[#F6E4C8] border border-[#D9B578]/80 shadow-[0_10px_26px_rgba(135,92,34,0.12)] hover:shadow-[0_16px_34px_rgba(168,116,42,0.22)] transition-all duration-300 flex flex-col justify-between"
                  >
                    {/* 1. Clean Dish Photography strictly on TOP with zero text overlays */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFE0C7]">
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* 2. Content strictly BELOW the photograph */}
                    <div className="p-3 sm:p-5 flex flex-col justify-between flex-grow">
                      <div>
                        {/* Category + Signature Pill inline below image */}
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="text-[9px] sm:text-[10.5px] uppercase tracking-[0.2em] text-[#9D6628] font-semibold truncate">
                              {item.category}
                            </span>
                            <span className="hidden sm:inline-block w-5 h-[1px] bg-[#C99B58]/70 shrink-0" />
                          </div>
                          {item.tags && item.tags.length > 0 && (
                            <span className="bg-[#22160D] text-[#F5D692] border border-[#D6A656]/55 px-2 py-0.5 rounded-full text-[8.5px] sm:text-[10px] font-medium inline-flex items-center gap-1 shrink-0 whitespace-nowrap">
                              <Sparkles size={9} />
                              <span>{item.tags[0]}</span>
                            </span>
                          )}
                        </div>

                        <h3 className="font-serif-luxury text-sm sm:text-xl font-medium text-[#1E130B] group-hover:text-[#965C1F] transition-colors line-clamp-1 mb-1">
                          {item.name}
                        </h3>

                        <p className="text-[11px] sm:text-[13px] text-[#5B4736] font-normal leading-relaxed mb-3 sm:mb-5 line-clamp-2">
                          {item.description}
                        </p>
                      </div>

                      {/* Price & Gold Pill Add to Cart Button */}
                      <div className="pt-2.5 sm:pt-3.5 border-t border-[#E6CFAF] flex items-center justify-between gap-2">
                        <span className="font-serif-luxury text-sm sm:text-[1.15rem] font-bold text-[#1E130B] tabular-nums">
                          {item.price}
                        </span>
                        <button
                          type="button"
                          onClick={() => addToCart(item)}
                          className="rounded-full bg-gradient-to-b from-[#F6DA9D] via-[#DDA852] to-[#BE8531] text-[#1D1209] hover:brightness-105 px-2.5 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-xs font-semibold shadow-[0_6px_14px_rgba(190,132,46,0.28)] inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer border border-[#FFF2CE]/70 shrink-0 transition-all active:scale-95"
                        >
                          <ShoppingBag size={12} />
                          <span>Add to Cart</span>
                          <ArrowRight size={11} className="hidden sm:inline-block" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {filteredItems.length === 0 && (
                <div className="text-center py-14">
                  <p className="font-serif-luxury text-2xl text-[#4A3728] mb-2">
                    No culinary items found
                  </p>
                  <p className="text-xs text-[#7A5E45] uppercase tracking-wider">
                    Try adjusting your search terms or category filter.
                  </p>
                </div>
              )}

              {/* Collapse Menu Action */}
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => {
                    setIsFullMenuOpen(false);
                    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#C2934C] bg-[#FDF4E6] hover:bg-[#F4E3C8] text-[#2D1D11] text-xs font-semibold px-5 py-2.5 transition-colors cursor-pointer"
                >
                  <ChevronUp size={15} />
                  <span>Collapse Full Menu</span>
                </button>
              </div>
            </div>

            {/* Bottom horizontal parchment fade matching MenuSection wave bridge */}
            <div
              aria-hidden="true"
              className="pointer-events-none h-10 w-full -mt-6"
              style={{
                background:
                  "linear-gradient(90deg, #F7E3C6 0%, #FDF1DF 46%, #F8E2C5 78%, #F1D3AE 100%)",
                maskImage: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 100%)",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
