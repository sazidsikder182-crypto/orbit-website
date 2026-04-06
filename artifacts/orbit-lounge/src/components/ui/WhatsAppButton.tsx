import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Phone, ExternalLink } from "lucide-react";

const WHATSAPP_NUMBER = "919999999999";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi! I'd like to place an order at Orbit Lounge 🚀\n\nMy order:\n"
);

export default function WhatsAppButton() {
  const [isExpanded, setIsExpanded] = useState(false);

  const openWhatsApp = (type: "order" | "question" | "reservation") => {
    let msg = "";
    if (type === "order") msg = encodeURIComponent("Hi Orbit Lounge! I'd like to place an order 🚀\n\nMy order:\n1. ");
    if (type === "question") msg = encodeURIComponent("Hi Orbit Lounge! I have a question about your menu 🪐");
    if (type === "reservation") msg = encodeURIComponent("Hi Orbit Lounge! I'd like to book a table 🍽️\n\nDate: \nTime: \nParty size: ");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
    setIsExpanded(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="bg-[#0a0f1a] border border-white/10 rounded-2xl p-4 w-56 shadow-[0_0_40px_rgba(0,0,0,0.6)]"
          >
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3">Chat on WhatsApp</p>
            <div className="space-y-2">
              <button
                onClick={() => openWhatsApp("order")}
                className="w-full text-left px-4 py-3 rounded-xl bg-white/5 hover:bg-[#25D366]/10 border border-white/8 hover:border-[#25D366]/30 text-white text-sm transition-all flex items-center gap-3"
              >
                <span className="text-lg">🛒</span>
                <span>Place an Order</span>
                <ExternalLink className="w-3 h-3 text-muted-foreground ml-auto" />
              </button>
              <button
                onClick={() => openWhatsApp("question")}
                className="w-full text-left px-4 py-3 rounded-xl bg-white/5 hover:bg-[#25D366]/10 border border-white/8 hover:border-[#25D366]/30 text-white text-sm transition-all flex items-center gap-3"
              >
                <span className="text-lg">❓</span>
                <span>Ask a Question</span>
                <ExternalLink className="w-3 h-3 text-muted-foreground ml-auto" />
              </button>
              <button
                onClick={() => openWhatsApp("reservation")}
                className="w-full text-left px-4 py-3 rounded-xl bg-white/5 hover:bg-[#25D366]/10 border border-white/8 hover:border-[#25D366]/30 text-white text-sm transition-all flex items-center gap-3"
              >
                <span className="text-lg">🍽️</span>
                <span>Book a Table</span>
                <ExternalLink className="w-3 h-3 text-muted-foreground ml-auto" />
              </button>
            </div>
            <p className="text-[10px] text-muted-foreground mt-3 text-center">We usually reply within 5 minutes</p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-14 h-14 rounded-full flex items-center justify-center shadow-[0_4px_30px_rgba(37,211,102,0.4)] transition-all relative"
        style={{ background: "#25D366" }}
      >
        <AnimatePresence mode="wait">
          {isExpanded ? (
            <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="w-6 h-6 text-white" />
            </motion.div>
          ) : (
            <motion.div key="wa" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageCircle className="w-6 h-6 text-white" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pulse ring */}
        <div className="absolute inset-0 rounded-full animate-ping opacity-30" style={{ background: "#25D366" }} />
      </motion.button>
    </div>
  );
}
