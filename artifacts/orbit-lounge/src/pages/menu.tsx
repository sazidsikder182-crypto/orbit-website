import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGetMenuCategories, useGetMenuItems } from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, ShoppingCart, Plus, Minus, Star, Leaf, Flame, Sparkles, Tag } from "lucide-react";
import { useCart } from "@/lib/CartContext";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<number | undefined>(undefined);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const { addToCart, items: cartItems, updateQuantity, total, itemCount, openCart } = useCart();
  const [, navigate] = useLocation();
  const { toast } = useToast();

  const { data: categories } = useGetMenuCategories();
  const { data: menuItems, isLoading } = useGetMenuItems({ 
    categoryId: activeCategory,
    search: debouncedSearch || undefined
  });

  // Simple debounce
  React.useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const handleAddToCart = (item: any) => {
    addToCart(item, 1);
    toast({
      title: "Added to Cart",
      description: `${item.name} has been added to your orbit.`,
    });
  };

  const getCartQuantity = (itemId: number) => {
    const cartItem = cartItems.find((i) => i.id === itemId);
    return cartItem ? cartItem.quantity : 0;
  };

  return (
    <div className="min-h-screen pt-24 pb-40 relative">
      {/* Decorative stars */}
      <div className="absolute inset-0 z-[-1] pointer-events-none overflow-hidden opacity-30">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-white animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-[0.2em] text-white neon-text mb-4">
            Galactic Menu
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our universe of flavors. From nebula-infused cocktails to supernova-seared steaks.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          <div className="relative flex-1 lg:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input 
              placeholder="Search the cosmos..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 h-12 bg-card/50 border-white/10 text-white focus-visible:ring-primary placeholder:text-muted-foreground"
            />
          </div>

          <div className="flex-1 overflow-x-auto pb-4 -mb-4 scrollbar-hide">
            <div className="flex gap-3 w-max">
              <Button
                variant={activeCategory === undefined ? "default" : "outline"}
                className={`h-12 rounded-full px-6 tracking-wider ${activeCategory === undefined ? 'bg-primary text-primary-foreground shadow-[0_0_15px_var(--color-primary)]' : 'border-white/10 text-muted-foreground hover:text-white'}`}
                onClick={() => setActiveCategory(undefined)}
              >
                All Systems
              </Button>
              {categories?.map((cat) => (
                <Button
                  key={cat.id}
                  variant={activeCategory === cat.id ? "default" : "outline"}
                  className={`h-12 rounded-full px-6 tracking-wider ${activeCategory === cat.id ? 'bg-primary text-primary-foreground shadow-[0_0_15px_var(--color-primary)]' : 'border-white/10 text-muted-foreground hover:text-white'}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <span className="mr-2 text-xl">{cat.icon}</span>
                  {cat.name}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Menu Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-card rounded-2xl h-96 animate-pulse border border-white/5" />
            ))}
          </div>
        ) : menuItems?.length === 0 ? (
          <div className="text-center py-20 border border-white/10 rounded-2xl bg-card/50">
            <Search className="w-16 h-16 mx-auto text-muted-foreground mb-4 opacity-50" />
            <h3 className="text-2xl font-bold text-white mb-2 tracking-wider">No Transmissions Found</h3>
            <p className="text-muted-foreground">Adjust your scanner frequencies and try another search.</p>
            <Button variant="outline" className="mt-6 border-primary/50 text-white" onClick={() => { setSearch(""); setActiveCategory(undefined); }}>
              Reset Scanners
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {menuItems?.map((item, i) => {
                const quantity = getCartQuantity(item.id);
                const hasImage = !!item.imageUrl;
                
                // Use generate_image placeholders for specific categories to show variety
                let fallbackImage = "/menu-burger.png";
                if (item.name.toLowerCase().includes("salad")) fallbackImage = "/menu-salad.png";
                else if (item.name.toLowerCase().includes("steak")) fallbackImage = "/menu-steak.png";
                else if (item.name.toLowerCase().includes("dessert") || item.name.toLowerCase().includes("cake")) fallbackImage = "/menu-dessert.png";
                else if (item.name.toLowerCase().includes("cocktail") || item.name.toLowerCase().includes("drink")) fallbackImage = "/menu-cocktail.png";

                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    key={item.id}
                    className="bg-card border border-white/10 rounded-2xl overflow-hidden hover:border-primary/50 transition-all hover:shadow-[0_0_30px_rgba(0,212,255,0.1)] group flex flex-col"
                  >
                    <div className="relative aspect-square overflow-hidden">
                      <img 
                        src={item.imageUrl || fallbackImage} 
                        alt={item.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-90" />
                      
                      <div className="absolute top-4 left-4 flex flex-col gap-2">
                        {item.isFeatured && (
                          <Badge className="bg-accent text-accent-foreground border-none">
                            <Sparkles className="w-3 h-3 mr-1" /> Featured
                          </Badge>
                        )}
                        {item.isVegetarian && (
                          <Badge className="bg-green-500/20 text-green-400 border border-green-500/50">
                            <Leaf className="w-3 h-3 mr-1" /> Veg
                          </Badge>
                        )}
                        {item.isSpicy && (
                          <Badge className="bg-red-500/20 text-red-400 border border-red-500/50">
                            <Flame className="w-3 h-3 mr-1" /> Spicy
                          </Badge>
                        )}
                      </div>
                      
                      {item.rating && (
                        <div className="absolute top-4 right-4 bg-background/80 backdrop-blur px-2 py-1 rounded-lg flex items-center gap-1 border border-white/10 text-sm">
                          <Star className="w-3 h-3 text-accent fill-accent" />
                          <span className="text-white font-bold">{item.rating.toFixed(1)}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="p-6 flex-1 flex flex-col relative z-10 -mt-10">
                      <div className="flex justify-between items-start mb-2 gap-4">
                        <h3 className="font-bold text-lg text-white leading-tight">{item.name}</h3>
                        <span className="text-primary font-mono font-bold text-lg shrink-0">Rs. {item.price.toFixed(2)}</span>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-6 flex-1">{item.description}</p>
                      
                      <div className="mt-auto">
                        {quantity > 0 ? (
                          <div className="flex items-center justify-between bg-primary/10 rounded-full border border-primary/30 p-1">
                            <Button 
                              size="icon" 
                              variant="ghost" 
                              className="h-10 w-10 rounded-full hover:bg-primary hover:text-primary-foreground text-primary"
                              onClick={() => updateQuantity(item.id, quantity - 1)}
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <span className="font-bold text-white font-mono w-8 text-center">{quantity}</span>
                            <Button 
                              size="icon" 
                              variant="ghost" 
                              className="h-10 w-10 rounded-full hover:bg-primary hover:text-primary-foreground text-primary"
                              onClick={() => updateQuantity(item.id, quantity + 1)}
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        ) : (
                          <Button 
                            className="w-full bg-white/5 hover:bg-primary hover:text-primary-foreground text-white border border-white/10 hover:border-primary transition-all group/btn"
                            onClick={() => handleAddToCart(item)}
                          >
                            <ShoppingCart className="w-4 h-4 mr-2" /> 
                            Add to Cart
                          </Button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* ─── FLOATING CHECKOUT BAR ─── */}
      <AnimatePresence>
        {itemCount > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", damping: 22, stiffness: 280 }}
            className="fixed bottom-0 left-0 right-0 z-40 p-4 pointer-events-none"
          >
            <div className="max-w-4xl mx-auto pointer-events-auto">
              <div className="bg-[#0a0f1a]/95 backdrop-blur-xl border border-primary/30 rounded-2xl p-4 shadow-[0_-4px_40px_rgba(0,212,255,0.2)] flex items-center gap-4">
                {/* Item summary */}
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0">
                    <ShoppingCart className="w-5 h-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-white font-bold text-sm">{itemCount} item{itemCount > 1 ? "s" : ""} in cart</p>
                    <p className="text-primary font-mono font-bold">₹{total.toFixed(0)}</p>
                  </div>
                </div>

                {/* Promo hint */}
                <div className="hidden sm:flex items-center gap-2 text-muted-foreground text-xs">
                  <Tag className="w-3 h-3" />
                  <span>Use code <strong className="text-primary">ORBIT20</strong> for 20% off</span>
                </div>

                {/* CTAs */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={openCart}
                    className="px-4 py-2.5 rounded-xl border border-white/10 hover:border-primary/30 text-white hover:text-primary text-xs font-medium tracking-wider transition-all"
                  >
                    View Cart
                  </button>
                  <button
                    onClick={() => navigate("/order")}
                    className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold text-xs tracking-widest uppercase hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] transition-all"
                  >
                    Checkout →
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
