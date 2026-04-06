"use client";
import { motion } from "framer-motion";
import { Zap, Dumbbell, Flame, Target, Activity, Users } from "lucide-react";

const programs = [
  { icon: Flame,    num: "01", name: "CrossFit WOD",       tag: "Daily",       desc: "Constantly varied functional movement at high intensity. The classic, done properly." },
  { icon: Dumbbell, num: "02", name: "Olympic Lifting",    tag: "2× Weekly",   desc: "Snatch and clean & jerk technique drilled under a certified coach's eye." },
  { icon: Zap,      num: "03", name: "Strength Cycle",     tag: "Barbell",     desc: "Structured 8-week cycles. Squat. Bench. Deadlift. Real numbers, real progress." },
  { icon: Target,   num: "04", name: "Metcon / Cardio",    tag: "HIIT",        desc: "Rower, ski erg, assault bike — glorious conditioning work for the engine." },
  { icon: Activity, num: "05", name: "Mobility & Recovery",tag: "2× Weekly",   desc: "Banded work, foam rolling, positional drills. The unsexy work that keeps you healthy." },
  { icon: Users,    num: "06", name: "Personal Coaching",  tag: "1-on-1",      desc: "Private sessions for returning-from-injury, beginners, or dialing in a lift." },
];

export default function Services() {
  return (
    <section id="services" className="relative py-28 bg-asphalt overflow-hidden">
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-blood-500/5 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <div className="text-blood-400 text-xs uppercase tracking-[0.3em] font-bold">// Programs</div>
            <h2 className="mt-4 display-huge text-5xl lg:text-7xl text-bone">
              Pick your<br />battle.
            </h2>
          </div>
          <p className="text-bone/60 max-w-md text-lg leading-relaxed">
            Six programs, one community. Start with a free intro WOD and we&apos;ll
            help you pick the track that makes sense for your body and goals.
          </p>
        </motion.div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-concrete">
          {programs.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative p-10 border-r border-b border-concrete hover:bg-graphite transition-all duration-500"
            >
              <div className="flex items-start justify-between">
                <div className="w-14 h-14 bg-concrete group-hover:bg-blood-500 flex items-center justify-center transition-colors">
                  <p.icon size={22} className="text-blood-400 group-hover:text-bone transition" />
                </div>
                <div className="display-huge text-5xl text-concrete group-hover:text-blood-500 transition-colors">
                  {p.num}
                </div>
              </div>
              <div className="mt-8">
                <div className="text-[10px] uppercase tracking-[0.3em] text-blood-400 font-bold">{p.tag}</div>
                <h3 className="mt-2 display-huge text-3xl text-bone">{p.name}</h3>
                <p className="mt-3 text-bone/60 leading-relaxed">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
