import { motion, AnimatePresence } from "motion/react";
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    setIsCheckoutOpen,
  } = useCart();

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
          />

          {/* Dark Champagne-Gold Luxury Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 26, stiffness: 220 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#0B0603] text-[#FFF8EE] border-l-2 border-[#E6BC6E]/75 shadow-[-16px_0_48px_rgba(0,0,0,0.85),0_0_26px_rgba(214,166,86,0.22)] flex flex-col overflow-hidden"
          >
            {/* Ambient subtle golden glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 85% 45%, rgba(214,166,86,0.08) 0%, transparent 45%), radial-gradient(circle at 50% 96%, rgba(235,172,72,0.16) 0%, transparent 35%)",
              }}
            />

            {/* Subtle faint botanical leaves on right margin */}
            <svg
              viewBox="0 0 90 180"
              className="pointer-events-none absolute right-0 top-[42%] w-20 text-[#7A6B3A]/20 z-0"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M88 160 C66 125 54 88 44 40" stroke="#6B5C30" strokeWidth="1.5" fill="none" />
              <path d="M68 124 C50 116 44 98 58 92 C70 100 72 114 68 124 Z" />
              <path d="M58 92 C40 84 36 66 50 62 C62 70 64 84 58 92 Z" />
              <path d="M74 96 C88 88 90 72 76 70 C66 78 66 88 74 96 Z" />
            </svg>

            {/* Header */}
            <div className="relative z-10 px-6 pt-6 pb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-[#E6BC6E]" size={20} />
                <h2 className="font-serif-luxury text-2xl font-normal text-[#FFF8EE]">
                  Your Online Order
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="p-2 text-[#E6BC6E] hover:text-white transition-colors cursor-pointer"
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>

            {/* Gold Header Hairline */}
            <div className="relative z-10 mx-6 h-[1px] bg-gradient-to-r from-[#D6A656]/25 via-[#E6BC6E]/80 to-[#D6A656]/25" />

            {/* Cart Items List */}
            <div className="relative z-10 flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-20">
                  <ShoppingBag size={46} className="mx-auto text-[#D6A656]/40 mb-4" />
                  <p className="font-serif-luxury text-2xl text-[#E8DFD1] mb-2">
                    Your cart is empty
                  </p>
                  <p className="text-xs text-[#B9A78E] uppercase tracking-wider">
                    Explore our signature menu and add dishes to begin.
                  </p>
                </div>
              ) : (
                cart.map((ci) => (
                  <div
                    key={ci.item.id}
                    className="flex gap-3.5 pb-4 border-b border-[#D6A656]/15 items-start"
                  >
                    <div className="w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-lg overflow-hidden border border-[#D6A656]/45 shrink-0 bg-[#1B120B]">
                      <img
                        src={ci.item.image}
                        alt={ci.item.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif-luxury text-base font-normal truncate text-[#FFF8EE]">
                        {ci.item.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#E6BC6E] font-medium mt-0.5 tabular-nums">
                        {ci.item.price}
                      </p>

                      <div className="mt-2.5 flex items-center justify-end gap-3">
                        <div className="inline-flex items-center rounded-md border border-[#D6A656]/45 bg-[#160E08]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(ci.item.id, -1)}
                            className="px-2.5 py-1.5 text-[#E6BC6E] hover:text-white transition-colors cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-2.5 text-xs font-semibold text-[#FFF8EE] tabular-nums">
                            {ci.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(ci.item.id, 1)}
                            className="px-2.5 py-1.5 text-[#E6BC6E] hover:text-white transition-colors cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(ci.item.id)}
                          className="p-1.5 text-red-500 hover:text-red-400 transition-colors cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="relative z-10 px-6 pt-4 pb-6 bg-gradient-to-t from-[#090502] via-[#0D0804] to-transparent">
                <div className="h-[1px] bg-gradient-to-r from-transparent via-[#D6A656]/60 to-transparent mb-4" />

                <div className="space-y-2.5 mb-5">
                  <div className="flex justify-between text-xs text-[#E8DFD1]/85">
                    <span>Subtotal</span>
                    <span className="font-medium text-[#FFF8EE] tabular-nums">
                      PKR {subtotal.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-[#E8DFD1]/85">
                    <span>Estimated Delivery / Packaging</span>
                    <span className="font-medium text-[#FFF8EE] tabular-nums">PKR 250</span>
                  </div>
                  <div className="pt-3 mt-1 border-t border-[#D6A656]/20 flex justify-between items-baseline">
                    <span className="font-serif-luxury text-lg text-[#FFF8EE]">Total Amount</span>
                    <span className="font-serif-luxury text-2xl font-semibold text-[#E6BC6E] tabular-nums">
                      PKR {(subtotal + (subtotal > 0 ? 250 : 0)).toLocaleString()}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleProceedToCheckout}
                  className="w-full rounded-xl bg-gradient-to-b from-[#F9E3B3] via-[#DFB062] to-[#C28A38] text-[#1A1008] hover:brightness-105 text-xs uppercase tracking-[0.16em] py-3.5 transition-all font-semibold flex items-center justify-center gap-2.5 shadow-[0_10px_26px_rgba(214,166,86,0.38)] border border-[#FFF1CE]/80 cursor-pointer active:scale-[0.98]"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            )}

            {/* Subtle Decorative Culinary Garnish Vignette at Very Bottom */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative z-0 h-14 w-full overflow-hidden shrink-0"
            >
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80"
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-bottom opacity-45"
                style={{
                  maskImage: "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0) 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0) 100%)",
                }}
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
