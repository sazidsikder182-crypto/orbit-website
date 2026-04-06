import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import {
  ArrowRight, Star, Clock, MapPin, Users, Rocket, Sparkles,
  ChevronRight, ChevronLeft, Zap, ShieldCheck, Bike, UtensilsCrossed,
  Flame, Leaf, Plus, ShoppingCart, Timer, BookOpen, ChefHat
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useGetStats, useGetFeatured, useGetMenuItems } from "@workspace/api-client-react";
import { useCart } from "@/lib/CartContext";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const popularRef = useRef<HTMLDivElement>(null);

  const { data: stats } = useGetStats();
  const { data: featured } = useGetFeatured();
  const { data: allItems } = useGetMenuItems({});
  const { addToCart, openCart } = useCart();
  const { toast } = useToast();

  const popularItems = allItems?.filter(i => i.rating && i.rating >= 4.5).slice(0, 8) ?? [];

  // Countdown to midnight for daily specials
  const [timeLeft, setTimeLeft] = useState({ h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const midnight = new Date(); midnight.setHours(24, 0, 0, 0);
      const diff = Math.max(0, midnight.getTime() - now.getTime());
      setTimeLeft({ h: Math.floor(diff / 3600000), m: Math.floor((diff % 3600000) / 60000), s: Math.floor((diff % 60000) / 1000) });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  const dailySpecials = [
    { emoji: "🍔", name: "Nebula Double Stack", desc: "2 premium beef patties, cosmic sauce, cheddar, caramelised onions", price: 349, original: 449, left: 8, badge: "BESTSELLER" },
    { emoji: "🦞", name: "Orbital Lobster Bisque", desc: "Creamy saffron-infused bisque with butter-poached claw meat", price: 549, original: 699, left: 5, badge: "CHEF'S PICK" },
    { emoji: "🍕", name: "Supernova Truffle Pizza", desc: "12\" wood-fired with black truffle oil, mushrooms & ricotta", price: 499, original: 599, left: 12, badge: "LIMITED" },
    { emoji: "🍮", name: "Comet Crème Brûlée", desc: "Vanilla custard with gold-leaf caramel crust & berries", price: 199, original: 249, left: 15, badge: "SWEET DEAL" },
  ];

  const handleAddToCart = (item: any) => {
    addToCart(item, 1);
    toast({ title: `Added to cart`, description: item.name });
    openCart();
  };

  const scrollPopular = (dir: "left" | "right") => {
    if (!popularRef.current) return;
    popularRef.current.scrollBy({ left: dir === "right" ? 320 : -320, behavior: "smooth" });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };
  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
  };

  return (
    <div className="flex flex-col min-h-screen">

      {/* ─── OFFERS TICKER ─── */}
      <div className="bg-primary/10 border-b border-primary/20 py-2 overflow-hidden relative">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 whitespace-nowrap w-max"
        >
          {[
            "🚀 Free delivery on orders above ৳500",
            "⭐ 4.8 rated restaurant in the city",
            "🪐 20% off on your first online order — use ORBIT20",
            "🍔 New Cosmic Burger added to the menu!",
            "⏱️ Average delivery in 30 minutes",
            "🚀 Free delivery on orders above ৳500",
            "⭐ 4.8 rated restaurant in the city",
            "🪐 20% off on your first online order — use ORBIT20",
            "🍔 New Cosmic Burger added to the menu!",
            "⏱️ Average delivery in 30 minutes",
          ].map((text, i) => (
            <span key={i} className="text-xs text-primary/80 font-mono tracking-wider">{text}</span>
          ))}
        </motion.div>
      </div>

      {/* ─── HERO ─── */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.div style={{ y: y1 }} className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-[100px]" />
          <motion.div style={{ y: y2 }} className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px]" />
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full bg-white animate-pulse"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  width: `${Math.random() * 2 + 1}px`,
                  height: `${Math.random() * 2 + 1}px`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 3}s`
                }}
              />
            ))}
          </div>
        </div>

        <div className="container relative z-10 mx-auto px-4 flex flex-col lg:flex-row items-center gap-16 pt-16">
          {/* Left — Text */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6"
            >
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-xs text-primary font-mono tracking-widest uppercase">Now Accepting Orders</span>
            </motion.div>

            <motion.h1
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-[0.15em] text-white neon-text mb-6 leading-none"
            >
              Orbit<br />Lounge
            </motion.h1>

            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl md:text-2xl text-muted-foreground font-light tracking-wide max-w-lg mx-auto lg:mx-0 mb-10"
            >
              Where every meal is<br />
              <span className="text-white font-medium">Out of This World.</span>
            </motion.p>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 mb-10 justify-center lg:justify-start"
            >
              <Link href="/menu">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_25px_var(--color-primary)] transition-all uppercase tracking-widest text-sm h-14 px-8 w-full sm:w-auto">
                  Explore Menu <Rocket className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link href="/reserve">
                <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/5 hover:border-white/40 uppercase tracking-widest text-sm h-14 px-8 w-full sm:w-auto">
                  Reserve a Table
                </Button>
              </Link>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex flex-wrap justify-center lg:justify-start gap-x-8 gap-y-3 text-xs font-mono tracking-widest text-muted-foreground uppercase"
            >
              <span className="flex items-center gap-1.5"><Star className="w-4 h-4 text-amber-400 fill-amber-400" /> 4.8 Rating</span>
              <span className="hidden sm:inline text-white/20">|</span>
              <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-primary" /> 12,500+ Guests</span>
              <span className="hidden sm:inline text-white/20">|</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-primary" /> 30 min Delivery</span>
              <span className="hidden sm:inline text-white/20">|</span>
              <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-primary" /> Premium Location</span>
            </motion.div>
          </div>

          {/* Right — 3D Planet */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="flex-shrink-0 relative"
          >
            <div className="w-64 h-64 md:w-80 md:h-80 relative mx-auto group">
              {/* Outer ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-15%] rounded-full border border-primary/30 group-hover:border-primary/60 transition-colors"
                style={{ rotateX: "60deg", rotateY: "20deg" }}
              >
                <div className="absolute top-0 left-1/2 w-3 h-3 bg-primary rounded-full shadow-[0_0_15px_var(--color-primary)] -translate-x-1/2 -translate-y-1/2" />
              </motion.div>

              {/* Second orbit ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-30%] rounded-full border border-primary/10"
                style={{ rotateX: "70deg", rotateY: "10deg" }}
              >
                <div className="absolute bottom-0 right-1/4 w-2 h-2 bg-amber-400 rounded-full shadow-[0_0_10px_#f59e0b]" />
              </motion.div>

              {/* Planet body */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-secondary to-background shadow-[0_0_60px_rgba(0,212,255,0.5),inset_0_0_40px_rgba(0,212,255,0.2)] overflow-hidden">
                <div className="absolute inset-0 bg-[url('/hero-bg.png')] opacity-50 mix-blend-overlay bg-cover bg-center animate-[spin_60s_linear_infinite]" />
              </div>

              {/* Glow */}
              <div className="absolute inset-[-10%] rounded-full bg-primary/10 blur-2xl animate-pulse" />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          style={{ opacity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Scroll</span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </section>

      {/* ─── OFFER CARDS ─── */}
      <section className="py-8 bg-background/50 border-y border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Bike, title: "Free Delivery", subtitle: "On orders above ৳500", color: "text-primary", bg: "bg-primary/10 border-primary/20" },
              { icon: Zap, title: "30 Min Delivery", subtitle: "Lightning fast to your door", color: "text-amber-400", bg: "bg-amber-400/10 border-amber-400/20" },
              { icon: ShieldCheck, title: "Safe Payments", subtitle: "Card, UPI & Cash on Delivery", color: "text-green-400", bg: "bg-green-400/10 border-green-400/20" },
              { icon: UtensilsCrossed, title: "Fresh Daily", subtitle: "All items made fresh today", color: "text-purple-400", bg: "bg-purple-400/10 border-purple-400/20" },
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`flex items-center gap-4 p-4 rounded-2xl border ${card.bg} backdrop-blur`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.bg} shrink-0`}>
                  <card.icon className={`w-6 h-6 ${card.color}`} />
                </div>
                <div>
                  <p className={`font-bold text-sm ${card.color}`}>{card.title}</p>
                  <p className="text-muted-foreground text-xs">{card.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      {stats && (
        <section className="py-20 relative">
          <div className="container mx-auto px-4">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
            >
              {[
                { label: "Dishes Served", value: stats.totalDishes + "+", emoji: "🍽️" },
                { label: "Happy Customers", value: stats.happyCustomers + "+", emoji: "😄" },
                { label: "Avg Rating", value: stats.avgRating.toFixed(1), emoji: "⭐" },
                { label: "Years Active", value: stats.yearsOfExperience, emoji: "🪐" },
              ].map((stat, i) => (
                <motion.div key={i} variants={itemVariants} className="group">
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300 inline-block">{stat.emoji}</div>
                  <h3 className="text-3xl md:text-5xl font-black text-white neon-text mb-2">{stat.value}</h3>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* ─── POPULAR DISHES (Horizontal Scroll) ─── */}
      {popularItems.length > 0 && (
        <section className="py-16 relative overflow-hidden">
          <div className="container mx-auto px-4 mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl md:text-4xl font-black uppercase tracking-widest text-white mb-2">
                🔥 Most Popular
              </h2>
              <p className="text-muted-foreground text-sm">Customer favourites, ordered again and again</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => scrollPopular("left")}
                className="w-10 h-10 rounded-full border border-white/10 hover:border-primary/40 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollPopular("right")}
                className="w-10 h-10 rounded-full border border-white/10 hover:border-primary/40 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={popularRef}
            className="flex gap-5 overflow-x-auto scrollbar-hide px-4 pb-4"
            style={{ scrollbarWidth: "none" }}
          >
            {popularItems.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="relative flex-shrink-0 w-64 bg-card border border-white/8 rounded-2xl overflow-hidden hover:border-primary/40 hover:shadow-[0_0_25px_rgba(0,212,255,0.08)] transition-all group"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={item.imageUrl || "/menu-burger.png"}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />

                  <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                    {item.isFeatured && (
                      <Badge className="bg-primary/80 text-[10px] backdrop-blur">
                        <Sparkles className="w-2.5 h-2.5 mr-1" /> Popular
                      </Badge>
                    )}
                    {item.isVegetarian && (
                      <Badge className="bg-green-500/80 text-[10px] backdrop-blur border-0">
                        <Leaf className="w-2.5 h-2.5 mr-1" /> Veg
                      </Badge>
                    )}
                    {item.isSpicy && (
                      <Badge className="bg-red-500/80 text-[10px] backdrop-blur border-0">
                        <Flame className="w-2.5 h-2.5 mr-1" /> Spicy
                      </Badge>
                    )}
                  </div>

                  {item.rating && (
                    <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 backdrop-blur px-2 py-0.5 rounded-full border border-white/10">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      <span className="text-white text-xs font-bold">{item.rating.toFixed(1)}</span>
                    </div>
                  )}
                </div>

                <div className="p-4">
                  <h3 className="font-bold text-white text-sm leading-tight mb-1 line-clamp-1">{item.name}</h3>
                  <p className="text-muted-foreground text-xs line-clamp-2 mb-3">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-primary font-black font-mono text-base">৳{item.price.toFixed(0)}</span>
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="w-8 h-8 rounded-full bg-primary flex items-center justify-center hover:shadow-[0_0_12px_var(--color-primary)] transition-all hover:scale-110"
                    >
                      <Plus className="w-4 h-4 text-primary-foreground" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="container mx-auto px-4 mt-6 text-center">
            <Link href="/menu">
              <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/10">
                View Full Menu <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </section>
      )}

      {/* ─── FEATURED DISHES ─── */}
      {featured && featured.featuredItems.length > 0 && (
        <section className="py-20 relative">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <p className="text-primary font-mono tracking-widest text-xs uppercase mb-2">Chef's Selection</p>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-widest text-white mb-4">Galactic Favorites</h2>
              <div className="w-20 h-1 bg-primary mx-auto shadow-[0_0_10px_var(--color-primary)]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featured.featuredItems.slice(0, 3).map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="group relative bg-card border border-white/8 rounded-2xl overflow-hidden hover:border-primary/40 transition-all hover:shadow-[0_0_30px_rgba(0,212,255,0.1)]"
                >
                  <div className="aspect-[16/9] relative overflow-hidden">
                    <img
                      src={item.imageUrl || (i === 0 ? "/food-1.png" : "/menu-burger.png")}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                    <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground border-0">
                      <Sparkles className="w-3 h-3 mr-1" /> Featured
                    </Badge>
                  </div>

                  <div className="p-6 relative z-10 -mt-8">
                    <div className="flex justify-between items-start mb-2 gap-2">
                      <h3 className="text-xl font-bold text-white leading-tight">{item.name}</h3>
                      <span className="text-primary font-mono font-black text-lg shrink-0">৳{item.price.toFixed(0)}</span>
                    </div>
                    <p className="text-muted-foreground text-sm line-clamp-2 mb-5">{item.description}</p>

                    <button
                      onClick={() => handleAddToCart(item)}
                      className="w-full h-11 rounded-xl bg-primary/10 border border-primary/30 text-primary text-sm font-medium tracking-wider hover:bg-primary hover:text-primary-foreground transition-all flex items-center justify-center gap-2"
                    >
                      <ShoppingCart className="w-4 h-4" /> Add to Cart
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── RESTAURANT FEATURE ─── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 relative"
            >
              <div className="rounded-2xl overflow-hidden border border-white/10 relative group aspect-video">
                <img
                  src="/orbit-lounge-restaurant.png"
                  alt="Orbit Lounge Restaurant"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 border-2 border-primary/20 rounded-2xl pointer-events-none" />

                {/* Rating overlay */}
                <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-black/70 backdrop-blur px-4 py-2 rounded-xl border border-white/10">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="text-white font-bold text-sm">4.8</span>
                  <span className="text-muted-foreground text-xs">• 2,400+ reviews</span>
                </div>
              </div>
              <div className="absolute -top-4 -left-4 w-20 h-20 border-t-2 border-l-2 border-primary/40" />
              <div className="absolute -bottom-4 -right-4 w-20 h-20 border-b-2 border-r-2 border-primary/40" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 space-y-7"
            >
              <div>
                <p className="text-primary tracking-widest uppercase text-xs mb-3 font-mono">The Experience</p>
                <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-wider mb-5 leading-tight">
                  A Cosmic Culinary Journey
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Step out of the ordinary and into the extraordinary. Orbit Lounge combines avant-garde gastronomy with an immersive astronomical atmosphere.
                </p>
              </div>

              <ul className="space-y-4">
                {[
                  { icon: Sparkles, text: "Molecular Gastronomy Techniques" },
                  { icon: Star, text: "Award-winning Celestial Mixology" },
                  { icon: MapPin, text: "Premium Downtown Location" },
                  { icon: ShieldCheck, text: "Hygienic & FSSAI Certified Kitchen" },
                ].map((f, i) => (
                  <li key={i} className="flex items-center gap-4 text-white">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                      <f.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="font-medium tracking-wide">{f.text}</span>
                  </li>
                ))}
              </ul>

              <Link href="/reserve">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_20px_var(--color-primary)] mt-2 px-8 h-12 transition-all">
                  Book Your Table <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── DAILY SPECIALS ─── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/3 via-transparent to-transparent pointer-events-none" />
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-4">
            <div>
              <p className="text-amber-400 font-mono tracking-widest text-xs uppercase mb-2 flex items-center gap-2">
                <Timer className="w-3 h-3" /> Today Only
              </p>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-widest text-white">Daily Specials</h2>
              <p className="text-muted-foreground text-sm mt-2">Hand-picked by our chefs. Limited portions available.</p>
            </div>
            {/* Countdown */}
            <div className="bg-black/30 border border-amber-400/20 rounded-2xl px-6 py-4 text-center shrink-0">
              <p className="text-xs text-amber-400 font-mono uppercase tracking-widest mb-2">Offer Ends In</p>
              <div className="flex items-center gap-3">
                {[{ v: timeLeft.h, l: "HRS" }, { v: timeLeft.m, l: "MIN" }, { v: timeLeft.s, l: "SEC" }].map((t, i) => (
                  <React.Fragment key={i}>
                    <div className="text-center">
                      <div className="text-3xl font-black text-white font-mono w-12">{pad(t.v)}</div>
                      <div className="text-[9px] text-amber-400 tracking-widest">{t.l}</div>
                    </div>
                    {i < 2 && <span className="text-amber-400 text-2xl font-bold -mt-2">:</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {dailySpecials.map((special, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-white/8 rounded-2xl p-5 hover:border-amber-400/30 transition-all group relative overflow-hidden"
              >
                <div className="absolute top-3 right-3">
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-400 text-black tracking-widest">
                    {special.badge}
                  </span>
                </div>
                <div className="text-4xl mb-4">{special.emoji}</div>
                <h3 className="font-bold text-white text-sm mb-2 leading-tight pr-14">{special.name}</h3>
                <p className="text-muted-foreground text-xs mb-4 leading-relaxed">{special.desc}</p>

                <div className="flex items-center gap-2 mb-3">
                  <span className="text-amber-400 font-black font-mono text-lg">৳{special.price}</span>
                  <span className="text-muted-foreground text-xs line-through">৳{special.original}</span>
                  <span className="text-green-400 text-xs font-bold ml-auto">
                    {Math.round(((special.original - special.price) / special.original) * 100)}% OFF
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">
                    <span className="text-amber-400 font-bold">{special.left}</span> left
                  </p>
                  <Link href="/menu">
                    <button className="text-xs text-primary hover:text-primary/80 font-medium flex items-center gap-1">
                      Order <ArrowRight className="w-3 h-3" />
                    </button>
                  </Link>
                </div>

                {/* Stock bar */}
                <div className="mt-3 h-1 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
                    style={{ width: `${Math.min(special.left * 6, 100)}%` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BLOG / STORIES ─── */}
      <section className="py-20 relative border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-primary font-mono tracking-widest text-xs uppercase mb-2 flex items-center justify-center gap-2">
              <BookOpen className="w-3 h-3" /> From the Kitchen
            </p>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-widest text-white mb-4">Stories & Recipes</h2>
            <div className="w-20 h-1 bg-primary mx-auto shadow-[0_0_10px_var(--color-primary)]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                tag: "Chef's Note",
                date: "Apr 2, 2026",
                title: "The Secret Behind Our Nebula Sauce",
                desc: "Executive Chef Orion shares the 3-year journey to perfecting the umami-rich cosmic sauce that tops our most loved burgers.",
                emoji: "👨‍🍳",
                color: "text-primary bg-primary/10 border-primary/30",
                mins: 4,
              },
              {
                tag: "Behind the Scenes",
                date: "Mar 28, 2026",
                title: "A Day in the Life at Orbit Lounge Kitchen",
                desc: "From 9 AM prep to midnight service — a fly-on-the-wall look at the choreography that makes every plate perfect.",
                emoji: "🎬",
                color: "text-amber-400 bg-amber-400/10 border-amber-400/30",
                mins: 6,
              },
              {
                tag: "Recipe",
                date: "Mar 15, 2026",
                title: "Make Our Space-Dust Fries at Home",
                desc: "The crispy, smoky, faintly spiced fries that customers request the recipe for every week. Today, we share it.",
                emoji: "🍟",
                color: "text-green-400 bg-green-400/10 border-green-400/30",
                mins: 3,
              },
            ].map((post, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-white/8 rounded-2xl overflow-hidden hover:border-primary/20 transition-all group cursor-pointer"
              >
                <div className="h-40 bg-gradient-to-br from-background/80 to-card flex items-center justify-center border-b border-white/5 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
                  <span className="text-6xl relative z-10">{post.emoji}</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${post.color} uppercase tracking-wider`}>
                      {post.tag}
                    </span>
                    <span className="text-muted-foreground text-xs">{post.mins} min read</span>
                  </div>
                  <h3 className="font-black text-white text-base leading-tight mb-3 group-hover:text-primary transition-colors">{post.title}</h3>
                  <p className="text-muted-foreground text-xs leading-relaxed mb-4 line-clamp-3">{post.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground text-xs">{post.date}</span>
                    <span className="text-primary text-xs flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read More <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── REVIEWS ─── */}
      {featured && featured.latestReviews.length > 0 && (
        <section className="py-20 relative">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <p className="text-primary font-mono tracking-widest text-xs uppercase mb-2">What People Say</p>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-widest text-white mb-4">Cosmic Logs</h2>
              <div className="w-20 h-1 bg-primary mx-auto shadow-[0_0_10px_var(--color-primary)]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {featured.latestReviews.slice(0, 3).map((review, i) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card/50 backdrop-blur border border-white/8 p-7 rounded-2xl relative hover:border-primary/20 transition-colors"
                >
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className={`w-4 h-4 ${idx < review.rating ? "text-amber-400 fill-amber-400" : "text-muted-foreground"}`} />
                    ))}
                  </div>
                  <p className="text-white/80 italic mb-6 leading-relaxed">"{review.comment}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold uppercase text-sm">
                      {review.customerName.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-white text-sm">{review.customerName}</p>
                      {review.menuItemName && <p className="text-xs text-primary font-mono">{review.menuItemName}</p>}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link href="/reviews">
                <Button variant="link" className="text-primary hover:text-primary/80 uppercase tracking-widest">
                  Read All Reviews <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
