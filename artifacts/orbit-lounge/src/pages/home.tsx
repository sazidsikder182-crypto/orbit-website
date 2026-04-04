import React, { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Star, Clock, MapPin, Phone, ChefHat, Users, Rocket, Sparkles, ChevronRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGetStats, useGetFeatured } from "@workspace/api-client-react";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const { data: stats } = useGetStats();
  const { data: featured } = useGetFeatured();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0">
          <motion.div style={{ y: y1 }} className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-[100px]" />
          <motion.div style={{ y: y2 }} className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px]" />
        </div>

        <div className="container relative z-10 mx-auto px-4 flex flex-col items-center text-center mt-16">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative mb-8"
          >
            {/* Glowing Planet Logo */}
            <div className="w-32 h-32 md:w-48 md:h-48 relative mx-auto group">
              {/* Outer Orbit Ring */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-20%] rounded-full border border-primary/30 group-hover:border-primary/60 transition-colors"
                style={{ rotateX: '60deg', rotateY: '20deg' }}
              >
                <div className="absolute top-0 left-1/2 w-3 h-3 bg-primary rounded-full shadow-[0_0_15px_var(--color-primary)] -translate-x-1/2 -translate-y-1/2" />
              </motion.div>
              
              {/* Inner Planet */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-secondary to-background shadow-[0_0_50px_rgba(0,212,255,0.4)] overflow-hidden">
                <div className="absolute inset-0 bg-[url('/hero-bg.png')] opacity-50 mix-blend-overlay bg-cover bg-center animate-[spin_60s_linear_infinite]" />
              </div>
            </div>
          </motion.div>

          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-[0.2em] text-white neon-text mb-6"
          >
            Orbit Lounge
          </motion.h1>
          
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl md:text-2xl text-muted-foreground font-light tracking-wide max-w-2xl mx-auto mb-10"
          >
            Where Every Meal is Out of This World.
          </motion.p>

          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <Link href="/menu">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_20px_var(--color-primary)] transition-all uppercase tracking-widest text-sm h-14 px-8 w-full sm:w-auto">
                Explore Menu <Rocket className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/reserve">
              <Button variant="outline" size="lg" className="border-primary/50 text-white hover:bg-primary/10 uppercase tracking-widest text-sm h-14 px-8 w-full sm:w-auto">
                Reserve a Table
              </Button>
            </Link>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs md:text-sm font-mono tracking-widest text-muted-foreground uppercase"
          >
            <span className="flex items-center gap-1.5"><Star className="w-4 h-4 text-accent fill-accent" /> 4.8 Rating</span>
            <span className="hidden md:inline text-white/20">|</span>
            <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-primary" /> 12,500+ Customers</span>
            <span className="hidden md:inline text-white/20">|</span>
            <span className="flex items-center gap-1.5"><Rocket className="w-4 h-4 text-primary" /> 30 min Delivery</span>
            <span className="hidden md:inline text-white/20">|</span>
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-primary" /> Premium Location</span>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          style={{ opacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Descend</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </section>

      {/* Stats Section */}
      {stats && (
        <section className="py-20 bg-background/50 border-y border-white/5 relative z-10">
          <div className="container mx-auto px-4">
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
            >
              {[
                { label: "Dishes Served", value: stats.totalDishes + "+", icon: ChefHat },
                { label: "Happy Customers", value: stats.happyCustomers + "+", icon: Users },
                { label: "Avg Rating", value: stats.avgRating.toFixed(1), icon: Star },
                { label: "Years Exp", value: stats.yearsOfExperience, icon: Clock }
              ].map((stat, i) => (
                <motion.div key={i} variants={itemVariants} className="flex flex-col items-center gap-3 group">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]">{stat.value}</h3>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Featured Dishes */}
      {featured && featured.featuredItems.length > 0 && (
        <section className="py-32 relative">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-widest text-white mb-4">Galactic Favorites</h2>
              <div className="w-24 h-1 bg-primary mx-auto shadow-[0_0_10px_var(--color-primary)]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featured.featuredItems.slice(0, 3).map((item, i) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="group relative bg-card border border-white/10 rounded-2xl overflow-hidden hover:border-primary/50 transition-colors"
                >
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <img 
                      src={item.imageUrl || (i === 0 ? "/food-1.png" : i === 1 ? "/food-2.png" : `/menu-burger.png`)} 
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-80" />
                    <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                      <Sparkles className="w-3 h-3 mr-1" /> Featured
                    </Badge>
                  </div>
                  
                  <div className="p-6 relative z-10 -mt-12">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-white">{item.name}</h3>
                      <span className="text-primary font-mono font-bold">Rs. {item.price.toFixed(2)}</span>
                    </div>
                    <p className="text-muted-foreground text-sm line-clamp-2 mb-4">{item.description}</p>
                    
                    <Link href={`/menu?search=${item.name}`}>
                      <Button variant="ghost" className="w-full group/btn hover:bg-primary/20 hover:text-primary">
                        View Details <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-12 text-center">
              <Link href="/menu">
                <Button variant="outline" size="lg" className="border-primary/30 text-white hover:bg-primary/10">
                  View Full Menu <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Restaurant Feature */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-secondary/10" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 relative"
            >
              <div className="aspect-square md:aspect-video lg:aspect-square rounded-2xl overflow-hidden border border-white/10 relative group">
                <img 
                  src="/orbit-lounge-restaurant.png" 
                  alt="Orbit Lounge Restaurant" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 border-[2px] border-primary/20 rounded-2xl pointer-events-none" />
                
                {/* Play Button Overlay (Decorative) */}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                  <div className="w-20 h-20 rounded-full bg-primary/80 backdrop-blur flex items-center justify-center pl-2">
                    <Play className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-primary/50" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-primary/50" />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 space-y-8"
            >
              <div>
                <h4 className="text-primary tracking-widest uppercase text-sm mb-2 font-mono">The Experience</h4>
                <h2 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-wider mb-6">A Cosmic Culinary Journey</h2>
                <p className="text-muted-foreground leading-relaxed text-lg mb-4">
                  Step out of the ordinary and into the extraordinary. Orbit Lounge combines avant-garde gastronomy with an immersive astronomical atmosphere.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Bathed in warm amber lighting against deep cosmic blacks, our modern dining space offers a sanctuary for those seeking flavors that transcend planetary boundaries.
                </p>
              </div>
              
              <ul className="space-y-4">
                <li className="flex items-center gap-4 text-white">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-medium tracking-wide">Molecular Gastronomy Techniques</span>
                </li>
                <li className="flex items-center gap-4 text-white">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Star className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-medium tracking-wide">Award-winning Celestial Mixology</span>
                </li>
                <li className="flex items-center gap-4 text-white">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-medium tracking-wide">Premium Downtown Location</span>
                </li>
              </ul>
              
              <Link href="/reserve">
                <Button className="bg-white text-black hover:bg-gray-200 mt-4 px-8">
                  Book Your Journey
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {featured && featured.latestReviews.length > 0 && (
        <section className="py-32 relative">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-widest text-white mb-4">Transmission Logs</h2>
              <div className="w-24 h-1 bg-primary mx-auto shadow-[0_0_10px_var(--color-primary)]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featured.latestReviews.slice(0, 3).map((review, i) => (
                <motion.div 
                  key={review.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card/50 backdrop-blur border border-white/5 p-8 rounded-2xl relative"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, idx) => (
                      <Star 
                        key={idx} 
                        className={`w-4 h-4 ${idx < review.rating ? 'text-accent fill-accent' : 'text-muted-foreground'}`} 
                      />
                    ))}
                  </div>
                  <p className="text-white/80 italic mb-6 leading-relaxed">"{review.comment}"</p>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white font-bold uppercase border border-primary/30">
                      {review.customerName.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-white text-sm">{review.customerName}</p>
                      {review.menuItemName && (
                        <p className="text-xs text-primary font-mono">{review.menuItemName}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-12 text-center">
              <Link href="/reviews">
                <Button variant="link" className="text-primary hover:text-primary/80 uppercase tracking-widest">
                  Read All Logs <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
