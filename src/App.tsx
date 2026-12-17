import { useState } from "react";
import { CartProvider } from "./context/CartContext";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { BrandMarquee } from "./components/BrandMarquee";
import { OurStory } from "./components/OurStory";
import { SignatureExperiences } from "./components/SignatureExperiences";
import { MenuSection } from "./components/MenuSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { GallerySection } from "./components/GallerySection";
import { ReservationSection } from "./components/ReservationSection";
import { LocationContactSection } from "./components/LocationContactSection";
import { Footer } from "./components/Footer";
import { CartDrawer } from "./components/CartDrawer";
import { CheckoutModal } from "./components/CheckoutModal";
import { UtensilsCrossed, ShoppingBag } from "lucide-react";
import { useCart } from "./context/CartContext";

function MainApp() {
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [menuOpenTrigger, setMenuOpenTrigger] = useState(0);
  const [menuCategory, setMenuCategory] = useState("All");
  const { cartCount, setIsCartOpen } = useCart();

  const scrollToReservations = () => {
    const section = document.getElementById("reservations");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToMenu = (category?: string) => {
    setMenuCategory(typeof category === "string" ? category : "All");
    setMenuOpenTrigger((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-[#0B0603] text-[#59483D] selection:bg-[#B96F50] selection:text-white overflow-x-hidden">
      {/* Loading animation */}
      {!loadingComplete && (
        <LoadingScreen onComplete={() => setLoadingComplete(true)} />
      )}

      {/* Navigation Bar */}
      <Navbar onReserveClick={scrollToReservations} onOrderOnlineClick={() => scrollToMenu("All")} />

      {/* Main Content Sections */}
      <main>
        <Hero onExploreMenu={() => scrollToMenu("All")} onReserveClick={scrollToReservations} />
        <BrandMarquee />
        <OurStory />
        <SignatureExperiences onExploreMenu={scrollToMenu} />
        <MenuSection externalOpenTrigger={menuOpenTrigger} externalCategory={menuCategory} />
        <ExperienceSection />
        <GallerySection />
        <ReservationSection />
        <LocationContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Cart & Checkout Drawers/Modals */}
      <CartDrawer />
      <CheckoutModal />

      {/* Floating Quick Action Buttons for Mobile */}
      <div className="fixed bottom-5 right-5 z-30 flex flex-col gap-2.5 lg:hidden">
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative bg-[#B96F50] text-white p-3.5 rounded-full shadow-xl flex items-center justify-center border border-white"
          aria-label="Open Online Cart"
        >
          <ShoppingBag size={18} />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#59483D] text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {cartCount}
            </span>
          )}
        </button>
        <button
          onClick={scrollToReservations}
          className="bg-[#59483D] text-white p-3.5 rounded-full shadow-xl flex items-center justify-center border border-[#C4A16A]"
          aria-label="Reserve a Table"
        >
          <UtensilsCrossed size={18} className="text-[#C4A16A]" />
        </button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <MainApp />
    </CartProvider>
  );
}
