import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Star, Clock, MapPin, Sparkles, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/orbit-lounge-restaurant.png" alt="Orbit Lounge Exterior" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
        </div>

        <div className="container relative z-10 mx-auto px-4 flex flex-col items-center text-center mt-20">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-black uppercase tracking-[0.2em] text-white neon-text mb-6"
          >
            Our Story
          </motion.h1>
          
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl text-muted-foreground font-light tracking-wide max-w-2xl mx-auto"
          >
            Born from a desire to merge avant-garde gastronomy with astronomical wonder.
          </motion.p>
        </div>
      </section>

      {/* The Experience */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 relative space-y-8"
            >
              <div>
                <h4 className="text-primary tracking-widest uppercase text-sm mb-2 font-mono">The Experience</h4>
                <h2 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-wider mb-6">Cosmic Atmosphere</h2>
                <p className="text-muted-foreground leading-relaxed text-lg mb-4">
                  Step into a realm where deep space blacks meet neon cyan and warm amber. Every detail of our interior is meticulously crafted to transport you from the busy city streets into a tranquil orbital sanctuary.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Our private dining pods mimic orbital capsules, while our main hall features dynamic lighting that reflects the slow drift of nebulas. The music, the scent, and the visual aesthetics align perfectly with the dishes served.
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 relative group">
                <img 
                  src="/interior-1.png" 
                  alt="Interior" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team & Features */}
      <section className="py-24 relative bg-card/30 border-y border-white/5">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 relative space-y-8"
            >
              <div>
                <h4 className="text-primary tracking-widest uppercase text-sm mb-2 font-mono">The Crew</h4>
                <h2 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-wider mb-6">Culinary Astronauts</h2>
                <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                  Led by Executive Chef Orion, our team pushes the boundaries of molecular gastronomy. We believe food should not just be tasted, but experienced visually and emotionally.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-center gap-4 text-white">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-primary" />
                    </div>
                    <span className="font-medium tracking-wide">Zero-G Private Dining Rooms</span>
                  </li>
                  <li className="flex items-center gap-4 text-white">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <Star className="w-5 h-5 text-primary" />
                    </div>
                    <span className="font-medium tracking-wide">Observation Balcony Seating</span>
                  </li>
                  <li className="flex items-center gap-4 text-white">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <span className="font-medium tracking-wide">Valet Docking Bay (Parking)</span>
                  </li>
                </ul>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 relative group">
                <img 
                  src="/interior-2.png" 
                  alt="Balcony View" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 relative text-center">
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-[0.2em] text-white neon-text mb-6">
            Ready to Launch?
          </h2>
          <p className="text-xl text-muted-foreground font-light mb-10 max-w-2xl mx-auto">
            Book your coordinates for an unforgettable evening.
          </p>
          <Link href="/reserve">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_20px_var(--color-primary)] px-12 h-16 text-lg uppercase tracking-widest">
              Reserve a Table <Rocket className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
