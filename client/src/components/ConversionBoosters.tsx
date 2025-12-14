import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingCart, X } from "lucide-react";
import { useEffect, useState } from "react";

const RECENT_SALES = [
  { name: "Michael from Texas", product: "Pro Wireless Adapter", time: "2 mins ago" },
  { name: "Sarah from California", product: "Netflix AI Box", time: "5 mins ago" },
  { name: "David from Florida", product: "Mini Dongle", time: "12 mins ago" },
  { name: "James from New York", product: "Pro Wireless Adapter", time: "18 mins ago" },
];

export function SocialProofToast() {
  const [isVisible, setIsVisible] = useState(false);
  const [saleIndex, setSaleIndex] = useState(0);

  useEffect(() => {
    // Initial delay
    const initialTimer = setTimeout(() => setIsVisible(true), 5000);

    // Cycle through sales
    const cycleTimer = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setSaleIndex((prev) => (prev + 1) % RECENT_SALES.length);
        setIsVisible(true);
      }, 2000); // Wait 2s before showing next
    }, 15000); // Show every 15s

    return () => {
      clearTimeout(initialTimer);
      clearInterval(cycleTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: -20 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, y: 20, x: -20 }}
          className="fixed bottom-6 left-6 z-40 hidden md:flex items-center gap-4 rounded-lg border border-primary/20 bg-slate-900/90 p-4 shadow-[0_0_15px_rgba(6,182,212,0.2)] backdrop-blur-md max-w-sm"
        >
          <div className="relative h-12 w-12 overflow-hidden rounded-md bg-white/5">
            <img 
              src="/images/category-adapter.png" 
              alt="Product" 
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="text-sm font-bold text-white">Someone just bought</p>
            <p className="text-xs text-primary">{RECENT_SALES[saleIndex].product}</p>
            <p className="text-[10px] text-muted-foreground">
              {RECENT_SALES[saleIndex].name} • {RECENT_SALES[saleIndex].time}
            </p>
          </div>
          <button 
            onClick={() => setIsVisible(false)}
            className="absolute top-2 right-2 text-muted-foreground hover:text-white"
          >
            <X className="h-3 w-3" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function StickyMobileCart({ price, onAdd }: { price: number; onAdd: () => void }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past 300px
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-background/95 p-4 backdrop-blur-lg md:hidden animate-in slide-in-from-bottom duration-300">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted-foreground">Total</p>
          <p className="text-lg font-bold text-white">${price}</p>
        </div>
        <Button onClick={onAdd} className="flex-1 bg-primary text-primary-foreground shadow-[0_0_10px_rgba(6,182,212,0.4)]">
          <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
        </Button>
      </div>
    </div>
  );
}
