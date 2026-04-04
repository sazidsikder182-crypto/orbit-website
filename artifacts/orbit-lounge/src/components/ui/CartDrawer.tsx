import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "wouter";
import { X, ShoppingCart, Plus, Minus, Trash2, Rocket, ArrowRight, Package } from "lucide-react";
import { useCart } from "@/lib/CartContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function CartDrawer() {
  const { items, isCartOpen, closeCart, updateQuantity, removeFromCart, total, itemCount } = useCart();
  const [, navigate] = useLocation();

  const handleCheckout = () => {
    closeCart();
    navigate("/order");
  };

  const deliveryFee = total >= 500 ? 0 : 49;
  const grandTotal = total + deliveryFee;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full sm:w-[420px] bg-[#0a0a0f] border-l border-white/10 z-[70] flex flex-col shadow-[-20px_0px_60px_rgba(0,212,255,0.1)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-white font-bold tracking-wider text-lg">YOUR ORBIT</h2>
                  <p className="text-muted-foreground text-xs">{itemCount} {itemCount === 1 ? "item" : "items"} in cart</p>
                </div>
              </div>
              <button
                onClick={closeCart}
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-muted-foreground hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free delivery banner */}
            {total > 0 && total < 500 && (
              <div className="mx-4 mt-4 px-4 py-2.5 rounded-xl bg-primary/10 border border-primary/20 flex items-center gap-2">
                <Rocket className="w-4 h-4 text-primary shrink-0" />
                <p className="text-xs text-primary">
                  Add <span className="font-bold">₹{(500 - total).toFixed(0)}</span> more for free delivery!
                </p>
                <div className="ml-auto bg-primary/20 rounded-full w-full max-w-[80px] h-1.5 overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ width: `${Math.min((total / 500) * 100, 100)}%` }}
                  />
                </div>
              </div>
            )}
            {total >= 500 && (
              <div className="mx-4 mt-4 px-4 py-2.5 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center gap-2">
                <Rocket className="w-4 h-4 text-green-400 shrink-0" />
                <p className="text-xs text-green-400 font-medium">You've unlocked free delivery!</p>
              </div>
            )}

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto py-4 px-4 space-y-3">
              <AnimatePresence>
                {items.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center h-64 gap-4"
                  >
                    <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center">
                      <Package className="w-10 h-10 text-muted-foreground opacity-50" />
                    </div>
                    <p className="text-muted-foreground text-sm text-center">
                      Your orbit is empty.<br />Add some cosmic delights!
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-primary/30 text-primary hover:bg-primary/10"
                      onClick={() => { closeCart(); navigate("/menu"); }}
                    >
                      Explore Menu
                    </Button>
                  </motion.div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20, height: 0 }}
                      className="flex gap-3 bg-white/3 border border-white/8 rounded-xl p-3 hover:border-primary/20 transition-colors group"
                    >
                      {/* Image */}
                      <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-white/5">
                        <img
                          src={item.imageUrl || "/menu-burger.png"}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-medium text-sm leading-tight truncate">{item.name}</p>
                        <p className="text-primary font-bold font-mono text-sm mt-0.5">₹{item.price.toFixed(0)}</p>

                        {/* Quantity controls */}
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 rounded-full bg-white/10 hover:bg-primary/20 hover:text-primary text-muted-foreground flex items-center justify-center transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-white font-bold text-sm w-4 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 rounded-full bg-white/10 hover:bg-primary/20 hover:text-primary text-muted-foreground flex items-center justify-center transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                          <span className="ml-auto text-white/60 text-xs font-mono">₹{(item.price * item.quantity).toFixed(0)}</span>
                        </div>
                      </div>

                      {/* Delete */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-red-400 self-start mt-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-white/10 p-5 space-y-4">
                {/* Bill Summary */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Item Total</span>
                    <span className="text-white font-mono">₹{total.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Delivery Fee</span>
                    {deliveryFee === 0 ? (
                      <span className="text-green-400 font-mono font-medium">FREE</span>
                    ) : (
                      <span className="text-white font-mono">₹{deliveryFee}</span>
                    )}
                  </div>
                  <div className="h-px bg-white/10 my-1" />
                  <div className="flex justify-between">
                    <span className="text-white font-bold tracking-wider">TOTAL</span>
                    <span className="text-primary font-bold font-mono text-lg">₹{grandTotal.toFixed(0)}</span>
                  </div>
                </div>

                <Button
                  className="w-full h-14 bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_25px_rgba(0,212,255,0.4)] transition-all uppercase tracking-widest font-bold text-sm"
                  onClick={handleCheckout}
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
