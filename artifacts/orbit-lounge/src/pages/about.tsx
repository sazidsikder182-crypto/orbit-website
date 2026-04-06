import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Star, Clock, MapPin, Sparkles, Rocket, Phone, Mail, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* ─── HERO ─── */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/orbit-lounge-restaurant.png" alt="Orbit Lounge Exterior" className="w-full h-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
          <div className="absolute inset-0 bg-primary/5 mix-blend-overlay" />
        </div>

        <div className="container relative z-10 mx-auto px-4 flex flex-col items-center text-center mt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6"
          >
            <Rocket className="w-4 h-4 text-primary" />
            <span className="text-xs text-primary font-mono tracking-widest uppercase">Est. 2019 · Bengaluru, India</span>
          </motion.div>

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

      {/* ─── THE EXPERIENCE ─── */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 space-y-8"
            >
              <div>
                <h4 className="text-primary tracking-widest uppercase text-sm mb-2 font-mono">The Experience</h4>
                <h2 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-wider mb-6">Cosmic Atmosphere</h2>
                <p className="text-muted-foreground leading-relaxed text-lg mb-4">
                  Step into a realm where deep space blacks meet neon cyan and warm amber. Every detail of our interior is meticulously crafted to transport you into a tranquil orbital sanctuary.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Our private dining pods mimic orbital capsules, while our main hall features dynamic lighting that reflects the slow drift of nebulas — the music, scent, and visuals align with the dishes served.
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
                <img src="/interior-1.png" alt="Interior" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 border-2 border-primary/10 rounded-2xl pointer-events-none" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── TEAM ─── */}
      <section className="py-24 relative bg-card/30 border-y border-white/5">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 space-y-8"
            >
              <div>
                <h4 className="text-primary tracking-widest uppercase text-sm mb-2 font-mono">The Crew</h4>
                <h2 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-wider mb-6">Culinary Astronauts</h2>
                <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                  Led by Executive Chef Orion, our team pushes the boundaries of molecular gastronomy. We believe food should not just be tasted — but experienced.
                </p>
                <ul className="space-y-4">
                  {[
                    { icon: Sparkles, label: "Zero-G Private Dining Rooms" },
                    { icon: Star, label: "Observation Balcony Seating" },
                    { icon: MapPin, label: "Valet Docking Bay (Parking)" },
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-4 text-white">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="font-medium tracking-wide">{item.label}</span>
                    </li>
                  ))}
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
                <img src="/interior-2.png" alt="Balcony View" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── FIND US + MAP ─── */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-primary font-mono tracking-widest text-xs uppercase mb-2">Find Us</p>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-widest text-white mb-4">Our Location</h2>
            <div className="w-20 h-1 bg-primary mx-auto shadow-[0_0_10px_var(--color-primary)]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="bg-card border border-white/8 rounded-2xl p-6 space-y-5">
                {[
                  {
                    icon: MapPin,
                    title: "Address",
                    content: "42 Galactic Avenue, Indiranagar\nBengaluru, Karnataka 560038",
                    color: "text-primary",
                    bg: "bg-primary/10"
                  },
                  {
                    icon: Phone,
                    title: "Phone",
                    content: "+91 99999 99999\n+91 88888 88888",
                    color: "text-green-400",
                    bg: "bg-green-400/10"
                  },
                  {
                    icon: Mail,
                    title: "Email",
                    content: "hello@orbitlounge.in\nreservations@orbitlounge.in",
                    color: "text-amber-400",
                    bg: "bg-amber-400/10"
                  },
                  {
                    icon: Clock,
                    title: "Hours",
                    content: "Mon–Fri: 12:00 PM – 11:00 PM\nSat–Sun: 11:00 AM – 11:30 PM",
                    color: "text-purple-400",
                    bg: "bg-purple-400/10"
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className={`w-11 h-11 rounded-xl ${item.bg} flex items-center justify-center shrink-0`}>
                      <item.icon className={`w-5 h-5 ${item.color}`} />
                    </div>
                    <div>
                      <p className={`text-xs font-mono uppercase tracking-widest ${item.color} mb-1`}>{item.title}</p>
                      {item.content.split("\n").map((line, j) => (
                        <p key={j} className="text-white text-sm">{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-primary/10 border border-primary/20 rounded-2xl p-5 flex items-center gap-4">
                <Navigation className="w-6 h-6 text-primary shrink-0" />
                <div>
                  <p className="text-white font-bold text-sm">Get Directions</p>
                  <p className="text-muted-foreground text-xs mt-0.5">2 mins from 100 Feet Road, Indiranagar</p>
                </div>
                <a
                  href="https://maps.google.com/?q=Indiranagar,Bengaluru"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto shrink-0"
                >
                  <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs">
                    Open Maps
                  </Button>
                </a>
              </div>
            </motion.div>

            {/* Map Embed */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden border border-white/10 h-[420px] relative"
            >
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=77.6229%2C12.9716%2C77.6529%2C12.9916&layer=mapnik&marker=12.9816%2C77.6379"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.85) saturate(1.2)" }}
                loading="lazy"
                title="Orbit Lounge Location"
              />
              <div className="absolute inset-0 border-2 border-primary/10 rounded-2xl pointer-events-none" />
              <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur border border-primary/30 rounded-xl px-4 py-2.5 flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span className="text-white text-xs font-mono">Orbit Lounge · Indiranagar</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24 relative text-center">
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-[0.2em] text-white neon-text mb-6">
            Ready to Launch?
          </h2>
          <p className="text-xl text-muted-foreground font-light mb-10 max-w-2xl mx-auto">
            Book your coordinates for an unforgettable evening.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/reserve">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_20px_var(--color-primary)] px-12 h-14 text-sm uppercase tracking-widest">
                Reserve a Table <Rocket className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/menu">
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/5 px-12 h-14 text-sm uppercase tracking-widest">
                View Menu <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
