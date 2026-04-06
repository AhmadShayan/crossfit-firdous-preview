"use client";
import { motion } from "framer-motion";
import { Star, Flame, ChevronRight } from "lucide-react";
import { business } from "../data";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden bg-asphalt">
      {/* Hero image */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/photos/hero.jpg)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-asphalt via-asphalt/70 to-blood-700/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-asphalt via-transparent to-transparent" />
      </div>

      {/* Diagonal red slash accent */}
      <div
        className="absolute top-0 right-0 w-[42%] h-[58%] bg-blood-500/95 hidden md:block"
        style={{ clipPath: "polygon(18% 0, 100% 0, 100% 100%, 0 100%)" }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blood-400 to-blood-700" />
      </div>

      {/* Vertical strip "242 ATHLETES" */}
      <div className="absolute top-1/2 -translate-y-1/2 right-8 hidden lg:flex flex-col items-center gap-4 z-20">
        <div className="rotate-90 origin-center whitespace-nowrap text-bone/60 text-[10px] uppercase tracking-[0.4em] font-bold">
          242 Athletes · 4.7 ★ · Since Day One
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 min-h-screen flex flex-col justify-center pt-28 pb-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex items-center gap-3"
        >
          <div className="h-px w-16 bg-blood-500" />
          <span className="text-blood-400 text-xs uppercase tracking-[0.35em] font-bold">
            Gulberg III · Lahore
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-6 display-huge text-[4rem] sm:text-[6rem] lg:text-[10rem] text-bone"
        >
          FORGED
          <br />
          IN <span className="text-blood-500">GULBERG</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 text-bone/80 text-lg sm:text-xl max-w-xl leading-relaxed"
        >
          A real CrossFit box in the heart of Firdous Market — not a gym with
          treadmills and mirrors. Barbells, rigs, coaches who actually coach,
          and a community that shows up at 6 AM.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 bg-blood-500 hover:bg-blood-600 text-bone px-8 py-5 font-bold uppercase tracking-[0.15em] text-sm transition-all duration-300 animate-glow"
          >
            <Flame size={18} />
            Book a Free WOD
            <ChevronRight size={18} className="group-hover:translate-x-1 transition" />
          </a>
          <a
            href="#services"
            className="inline-flex items-center gap-2 border-2 border-bone/30 hover:border-blood-500 text-bone px-8 py-5 font-bold uppercase tracking-[0.15em] text-sm transition"
          >
            See the Programs
          </a>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="mt-16 flex flex-wrap gap-10 sm:gap-14"
        >
          <Stat label="Google Rating" value="4.7★" sub={`${business.reviewCount} athletes`} />
          <div className="w-px bg-bone/20 h-14 hidden sm:block" />
          <Stat label="Daily WODs" value="6" sub="6AM to 10PM" />
          <div className="w-px bg-bone/20 h-14 hidden sm:block" />
          <Stat label="Coaches" value="L1+" sub="CF certified" />
        </motion.div>
      </div>

      {/* Scrolling ticker */}
      <div className="absolute bottom-0 left-0 right-0 bg-blood-500 border-y-2 border-asphalt overflow-hidden">
        <div className="flex whitespace-nowrap animate-scroll-x py-3">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 pr-8 text-bone font-bold uppercase tracking-[0.2em] text-sm">
              <span>● CrossFit</span><span>● Olympic Lifting</span><span>● Metcon</span>
              <span>● Strength</span><span>● Mobility</span><span>● Free Intro WOD</span>
              <span>● CrossFit</span><span>● Olympic Lifting</span><span>● Metcon</span>
              <span>● Strength</span><span>● Mobility</span><span>● Free Intro WOD</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.25em] text-blood-400 font-bold">{label}</div>
      <div className="display-huge text-5xl text-bone mt-2">{value}</div>
      <div className="text-xs text-bone/60 mt-1">{sub}</div>
    </div>
  );
}
