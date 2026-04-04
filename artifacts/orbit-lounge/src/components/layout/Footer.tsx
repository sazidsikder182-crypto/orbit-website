import React from "react";
import { Link } from "wouter";
import { Rocket, Facebook, Twitter, Instagram, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background/80 backdrop-blur pt-16 pb-8 relative overflow-hidden">
      {/* Decorative stars */}
      <div className="absolute inset-0 z-[-1] pointer-events-none opacity-50">
        <div className="absolute top-10 left-[10%] w-1 h-1 bg-white rounded-full animate-pulse" />
        <div className="absolute top-20 right-[20%] w-1.5 h-1.5 bg-primary/80 rounded-full animate-pulse delay-75" />
        <div className="absolute bottom-20 left-[30%] w-1 h-1 bg-accent/80 rounded-full animate-pulse delay-150" />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group mb-6">
              <div className="relative w-6 h-6 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-primary/50" />
                <div className="absolute w-3 h-3 bg-primary rounded-full shadow-[0_0_10px_var(--color-primary)]" />
                <div className="absolute w-8 h-[1px] bg-primary/40 rotate-45" />
              </div>
              <span className="font-bold text-lg tracking-widest text-white drop-shadow-[0_0_8px_rgba(0,212,255,0.8)] uppercase">
                Orbit Lounge
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Where every meal is out of this world. Premium dining, cosmic atmosphere, and astronomical flavors.
            </p>
            <div className="flex gap-4 pt-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:bg-primary/20 hover:text-primary transition-colors border border-white/5 hover:border-primary/50">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:bg-primary/20 hover:text-primary transition-colors border border-white/5 hover:border-primary/50">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:bg-primary/20 hover:text-primary transition-colors border border-white/5 hover:border-primary/50">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold tracking-wider uppercase mb-6 drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">Navigation</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-primary transition-colors">Menu</Link>
              </li>
              <li>
                <Link href="/reserve" className="hover:text-primary transition-colors">Reservations</Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-primary transition-colors">Reviews</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold tracking-wider uppercase mb-6 drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">Contact</h3>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>123 Milky Way Blvd,<br/>Sector 7, Orion Arm</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>+1 (555) 000-SPACE</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span>hello@orbitlounge.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold tracking-wider uppercase mb-6 drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">Hours</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Mon - Thu</span>
                <span className="text-white">16:00 - 23:00</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Fri - Sat</span>
                <span className="text-white">16:00 - 02:00</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Sunday</span>
                <span className="text-white">14:00 - 22:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Orbit Lounge. All rights reserved across the galaxy.</p>
          <div className="flex items-center gap-2">
            <span>Powered by</span>
            <Rocket className="w-3 h-3 text-primary" />
            <span>Replit Agent</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
