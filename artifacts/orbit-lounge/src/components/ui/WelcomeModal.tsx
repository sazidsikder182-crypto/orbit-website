import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Rocket, Copy, CheckCheck, Tag, Clock, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function WelcomeModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    const seen = localStorage.getItem("orbit_welcome_seen");
    if (!seen) {
      const timer = setTimeout(() => setIsOpen(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    localStorage.setItem("orbit_welcome_seen", "1");
    setIsOpen(false);
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(code);
    setTimeout(() => setCopied(null), 2000);
  };

  const offers = [
    { code: "ORBIT20", label: "20% OFF", sub: "On your first order", color: "text-primary", bg: "bg-primary/10 border-primary/30", icon: Gift },
    { code: "FIRST50", label: "₹50 OFF", sub: "Orders above ₹399", color: "text-amber-400", bg: "bg-amber-400/10 border-amber-400/30", icon: Tag },
    { code: "SPACE", label: "FREE DELIVERY", sub: "On any order today", color: "text-green-400", bg: "bg-green-400/10 border-green-400/30", icon: Rocket },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100]"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 40 }}
            transition={{ type: "spring", damping: 20, stiffness: 260 }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="pointer-events-auto w-full max-w-md bg-[#080b14] border border-white/10 rounded-3xl overflow-hidden shadow-[0_0_80px_rgba(0,212,255,0.2)]">
              {/* Header */}
              <div className="relative bg-gradient-to-br from-primary/20 to-secondary/20 p-8 text-center border-b border-white/10 overflow-hidden">
                <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
                  {[...Array(20)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
                      style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 2}s` }}
                    />
                  ))}
                </div>
                <button
                  onClick={handleClose}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-muted-foreground hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="relative">
                  <div className="w-16 h-16 mx-auto mb-4 relative">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-[-8px] rounded-full border border-primary/40"
                    />
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-[0_0_25px_rgba(0,212,255,0.5)]">
                      <Rocket className="w-7 h-7 text-white" />
                    </div>
                  </div>
                  <h2 className="text-2xl font-black text-white uppercase tracking-widest neon-text mb-2">Welcome to Orbit Lounge!</h2>
                  <p className="text-muted-foreground text-sm">Your first visit deserves something special ✨</p>
                </div>
              </div>

              {/* Offers */}
              <div className="p-6 space-y-3">
                <p className="text-xs uppercase tracking-widest text-muted-foreground text-center mb-4 flex items-center justify-center gap-2">
                  <Clock className="w-3 h-3" /> Limited Time Offers — Tap to Copy
                </p>

                {offers.map((offer) => (
                  <button
                    key={offer.code}
                    onClick={() => copyCode(offer.code)}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl border ${offer.bg} transition-all hover:scale-[1.02] active:scale-[0.98] text-left`}
                  >
                    <div className={`w-11 h-11 rounded-xl ${offer.bg} flex items-center justify-center shrink-0`}>
                      <offer.icon className={`w-5 h-5 ${offer.color}`} />
                    </div>
                    <div className="flex-1">
                      <p className={`font-black text-base ${offer.color}`}>{offer.label}</p>
                      <p className="text-muted-foreground text-xs">{offer.sub}</p>
                    </div>
                    <div className={`flex items-center gap-2 ${offer.bg} px-3 py-1.5 rounded-lg border ${offer.bg}`}>
                      <span className="font-mono font-bold text-white text-sm tracking-widest">{offer.code}</span>
                      {copied === offer.code ? (
                        <CheckCheck className="w-4 h-4 text-green-400" />
                      ) : (
                        <Copy className={`w-4 h-4 ${offer.color}`} />
                      )}
                    </div>
                  </button>
                ))}

                <div className="pt-3 flex gap-3">
                  <Link href="/menu" className="flex-1">
                    <Button
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_20px_var(--color-primary)] h-12 uppercase tracking-widest font-bold text-sm"
                      onClick={handleClose}
                    >
                      Order Now <Rocket className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    className="text-muted-foreground hover:text-white hover:bg-white/5 h-12 text-xs"
                    onClick={handleClose}
                  >
                    Maybe Later
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
