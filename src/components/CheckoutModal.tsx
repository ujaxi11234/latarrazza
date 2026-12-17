import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  CheckCircle2,
  User,
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  ShoppingBag,
  ArrowLeft,
} from "lucide-react";
import confetti from "canvas-confetti";
import { useCart, OrderDetails } from "../context/CartContext";
import { RESTAURANT_INFO } from "../data/restaurantData";

export function CheckoutModal() {
  const {
    cart,
    subtotal,
    isCheckoutOpen,
    setIsCheckoutOpen,
    clearCart,
    lastOrder,
    setLastOrder,
  } = useCart();

  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    email: "",
    orderType: "delivery" as "delivery" | "pickup",
    address: "",
    specialInstructions: "",
  });

  const [loading, setLoading] = useState(false);

  const deliveryFee = subtotal > 0 ? 250 : 0;
  const totalAmount = subtotal + deliveryFee;

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      const newOrder: OrderDetails = {
        orderId: `LT-${Math.floor(100000 + Math.random() * 900000)}`,
        customerName: formData.customerName,
        phone: formData.phone,
        email: formData.email,
        orderType: formData.orderType,
        address: formData.address,
        specialInstructions: formData.specialInstructions,
        items: [...cart],
        totalAmount,
        date: new Date().toLocaleString(),
      };

      setLastOrder(newOrder);
      clearCart();

      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#E6BC6E", "#F9E3B3", "#C28A38"],
      });
    }, 900);
  };

  const closeModal = () => {
    setIsCheckoutOpen(false);
  };

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl rounded-2xl bg-[#0D0804] text-[#FFF8EE] shadow-2xl z-10 overflow-hidden border border-[#DFB062]/70 max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="p-5 sm:p-6 border-b border-[#D6A656]/25 bg-[#140D07] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="text-[#E6BC6E]" size={22} />
                <h2 className="font-serif-luxury text-2xl font-normal text-[#FFF8EE]">
                  {lastOrder ? "Order Confirmation" : "Online Ordering Checkout"}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="p-2 text-[#E6BC6E] hover:text-white transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X size={22} />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-8 overflow-y-auto flex-1">
              {lastOrder ? (
                <div className="text-center py-6">
                  <div className="inline-flex p-4 bg-[#19110A] text-[#E6BC6E] rounded-full mb-5 border border-[#D6A656]/50">
                    <CheckCircle2 size={48} />
                  </div>
                  <span className="text-xs uppercase tracking-[0.3em] text-[#E6BC6E] font-semibold block mb-2">
                    Demo Order Successfully Placed
                  </span>
                  <h3 className="font-serif-luxury text-3xl md:text-4xl text-[#FFF8EE] mb-2">
                    Thank You, {lastOrder.customerName}!
                  </h3>
                  <p className="text-sm font-semibold text-[#E6BC6E] mb-6">
                    Reference ID: {lastOrder.orderId}
                  </p>

                  <div className="rounded-xl bg-[#160E08] p-5 border border-[#D6A656]/30 text-left mb-6 space-y-3">
                    <div className="flex justify-between text-xs text-[#C4B5A0] border-b border-[#D6A656]/20 pb-2">
                      <span>Fulfillment Type:</span>
                      <span className="font-semibold text-[#FFF8EE] uppercase">
                        {lastOrder.orderType}
                      </span>
                    </div>
                    {lastOrder.orderType === "delivery" && (
                      <div className="flex justify-between text-xs text-[#C4B5A0] border-b border-[#D6A656]/20 pb-2 gap-4">
                        <span>Delivery Address:</span>
                        <span className="font-semibold text-[#FFF8EE] text-right">
                          {lastOrder.address}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-xs text-[#C4B5A0] border-b border-[#D6A656]/20 pb-2">
                      <span>Contact Phone:</span>
                      <span className="font-semibold text-[#FFF8EE]">{lastOrder.phone}</span>
                    </div>
                    <div className="pt-2">
                      <p className="text-xs font-semibold text-[#E6BC6E] mb-2 uppercase tracking-wider">
                        Ordered Items:
                      </p>
                      <ul className="space-y-1.5 text-xs text-[#E8DFD1]/85">
                        {lastOrder.items.map((ci, idx) => (
                          <li key={idx} className="flex justify-between">
                            <span>
                              {ci.quantity}x {ci.item.name}
                            </span>
                            <span className="font-medium text-[#FFF8EE] tabular-nums">
                              {ci.item.price}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-3 border-t border-[#D6A656]/25 flex justify-between text-sm font-semibold text-[#FFF8EE]">
                      <span>Total Paid (Demo):</span>
                      <span className="text-[#E6BC6E] tabular-nums">
                        PKR {lastOrder.totalAmount.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-[#B9A78E] mb-6">
                    Note: This is a frontend demo checkout interface. For real orders, please call{" "}
                    <strong className="text-[#FFF8EE]">{RESTAURANT_INFO.phone}</strong>.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setLastOrder(null);
                      setIsCheckoutOpen(false);
                    }}
                    className="rounded-full bg-gradient-to-b from-[#F9E3B3] via-[#DFB062] to-[#C28A38] text-[#1A1008] text-xs uppercase tracking-[0.18em] px-8 py-3.5 font-semibold cursor-pointer"
                  >
                    Return to Website
                  </button>
                </div>
              ) : (
                <form onSubmit={handleConfirmOrder} className="space-y-5">
                  <div className="rounded-xl bg-[#160E08] p-4 border border-[#D6A656]/30">
                    <div className="flex justify-between text-xs text-[#C4B5A0] mb-1">
                      <span>Items Count:</span>
                      <span className="font-semibold text-[#FFF8EE] tabular-nums">
                        {cart.reduce((s, c) => s + c.quantity, 0)} items
                      </span>
                    </div>
                    <div className="flex justify-between text-sm font-semibold text-[#FFF8EE]">
                      <span>Total Amount:</span>
                      <span className="text-[#E6BC6E] font-serif-luxury text-lg tabular-nums">
                        PKR {totalAmount.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.16em] text-[#E6BC6E] font-semibold mb-2">
                        Full Name *
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#E6BC6E]">
                          <User size={16} />
                        </span>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Ayesha Khan"
                          value={formData.customerName}
                          onChange={(e) =>
                            setFormData({ ...formData, customerName: e.target.value })
                          }
                          className="w-full rounded-xl pl-10 pr-4 py-3 bg-[#18100A] border border-[#D6A656]/35 text-sm text-[#FFF8EE] placeholder-[#9D8D77] focus:outline-none focus:border-[#E6BC6E]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.16em] text-[#E6BC6E] font-semibold mb-2">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#E6BC6E]">
                          <Phone size={16} />
                        </span>
                        <input
                          type="tel"
                          required
                          placeholder="+92 300 1234567"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full rounded-xl pl-10 pr-4 py-3 bg-[#18100A] border border-[#D6A656]/35 text-sm text-[#FFF8EE] placeholder-[#9D8D77] focus:outline-none focus:border-[#E6BC6E]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.16em] text-[#E6BC6E] font-semibold mb-2">
                        Email Address *
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#E6BC6E]">
                          <Mail size={16} />
                        </span>
                        <input
                          type="email"
                          required
                          placeholder="ayesha@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full rounded-xl pl-10 pr-4 py-3 bg-[#18100A] border border-[#D6A656]/35 text-sm text-[#FFF8EE] placeholder-[#9D8D77] focus:outline-none focus:border-[#E6BC6E]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.16em] text-[#E6BC6E] font-semibold mb-2">
                        Fulfillment Type *
                      </label>
                      <select
                        value={formData.orderType}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            orderType: e.target.value as "delivery" | "pickup",
                          })
                        }
                        className="w-full rounded-xl px-4 py-3 bg-[#18100A] border border-[#D6A656]/35 text-sm text-[#FFF8EE] focus:outline-none focus:border-[#E6BC6E]"
                      >
                        <option value="delivery" className="bg-[#18100A]">
                          Home Delivery (Islamabad / Rawalpindi)
                        </option>
                        <option value="pickup" className="bg-[#18100A]">
                          Store Pickup (The Centaurus Mall)
                        </option>
                      </select>
                    </div>
                  </div>

                  {formData.orderType === "delivery" && (
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.16em] text-[#E6BC6E] font-semibold mb-2">
                        Delivery Address in Islamabad *
                      </label>
                      <div className="relative">
                        <span className="absolute top-3.5 left-3 pointer-events-none text-[#E6BC6E]">
                          <MapPin size={16} />
                        </span>
                        <input
                          type="text"
                          required
                          placeholder="House / Apartment, Street, Sector (e.g. F-7/2, Islamabad)"
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          className="w-full rounded-xl pl-10 pr-4 py-3 bg-[#18100A] border border-[#D6A656]/35 text-sm text-[#FFF8EE] placeholder-[#9D8D77] focus:outline-none focus:border-[#E6BC6E]"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.16em] text-[#E6BC6E] font-semibold mb-2">
                      Special Instructions
                    </label>
                    <div className="relative">
                      <span className="absolute top-3.5 left-3 pointer-events-none text-[#E6BC6E]">
                        <MessageSquare size={16} />
                      </span>
                      <textarea
                        rows={2}
                        placeholder="Cutlery needed, extra sauce, doorbell instructions..."
                        value={formData.specialInstructions}
                        onChange={(e) =>
                          setFormData({ ...formData, specialInstructions: e.target.value })
                        }
                        className="w-full rounded-xl pl-10 pr-4 py-3 bg-[#18100A] border border-[#D6A656]/35 text-sm text-[#FFF8EE] placeholder-[#9D8D77] focus:outline-none focus:border-[#E6BC6E] resize-none"
                      />
                    </div>
                  </div>

                  <div className="pt-3 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="rounded-xl px-5 py-3 border border-[#D6A656]/55 text-[#FFF8EE] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#D6A656]/15 transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <ArrowLeft size={14} />
                      <span>Back</span>
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 rounded-xl bg-gradient-to-b from-[#F9E3B3] via-[#DFB062] to-[#C28A38] text-[#1A1008] hover:brightness-105 text-xs uppercase tracking-[0.16em] py-3.5 transition-all font-semibold shadow-[0_8px_22px_rgba(214,166,86,0.35)] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-[#1A1008] border-t-transparent rounded-full animate-spin" />
                          <span>Processing...</span>
                        </span>
                      ) : (
                        <span>Confirm Order (Demo)</span>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
