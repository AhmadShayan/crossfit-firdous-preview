"use client";
import { motion } from "framer-motion";
import { Dumbbell, Users, Timer, Trophy } from "lucide-react";

const pillars = [
  { icon: Dumbbell, title: "Real Barbells",  desc: "Rogue-style rigs, full bumper sets, platforms. Not cardio theatre." },
  { icon: Users,    title: "Small Classes",  desc: "Coaches scale every WOD to you. You don't get lost in a crowd." },
  { icon: Timer,    title: "Structured WODs",desc: "Programming that builds — not random workouts of the day." },
  { icon: Trophy,   title: "Proven Results", desc: "242 athletes. 4.7 stars. People keep showing up. That's the test." },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 bg-graphite overflow-hidden">
      <div className="absolute top-0 left-0 w-[40%] h-1 bg-blood-500" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-5 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
          className="lg:col-span-2 relative"
        >
          <div
            className="relative h-[520px] bg-cover bg-center border-2 border-blood-500/30"
            style={{ backgroundImage: "url(/photos/about.jpg)" }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-asphalt/90 via-transparent" />
            {/* Big number badge */}
            <div className="absolute -bottom-6 -right-6 bg-blood-500 px-6 py-4 shadow-2xl">
              <div className="text-[10px] uppercase tracking-[0.2em] text-bone/80 font-bold">Since day one</div>
              <div className="display-huge text-5xl text-bone mt-1">242</div>
              <div className="text-xs text-bone/80 font-bold uppercase">Athletes trained</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
          className="lg:col-span-3"
        >
          <div className="text-blood-400 text-xs uppercase tracking-[0.3em] font-bold">// The Box</div>
          <h2 className="mt-4 display-huge text-5xl lg:text-7xl text-bone">
            A box, not<br />a gym.
          </h2>
          <p className="mt-6 text-bone/70 text-lg leading-relaxed max-w-xl">
            Walk into most gyms in Gulberg and you&apos;ll find treadmills, mirrors,
            and Bluetooth speakers. Walk into ours and you&apos;ll find rigs,
            bumper plates, chalk on the floor, and a coach who knows your name.
          </p>
          <p className="mt-4 text-bone/60 leading-relaxed max-w-xl">
            We&apos;ve been doing CrossFit in Firdous since before it was cool. If
            you&apos;re serious about getting strong, moving well, and actually
            enjoying your training — drop in for a free intro WOD.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-4">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group flex gap-4 p-5 bg-concrete hover:bg-blood-500 border-l-4 border-blood-500 transition-all duration-300"
              >
                <div className="flex-shrink-0">
                  <p.icon size={22} className="text-blood-400 group-hover:text-bone transition" />
                </div>
                <div>
                  <div className="display-huge text-xl text-bone">{p.title}</div>
                  <div className="text-sm text-bone/60 group-hover:text-bone/90 mt-1">{p.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
