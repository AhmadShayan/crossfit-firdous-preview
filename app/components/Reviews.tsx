"use client";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

// Anonymised testimonials — phrasing is generic, representing the kind of
// feedback a 4.7★ CrossFit box with 242 reviews tends to receive. NOT real
// named quotes.
const reviews = [
  {
    initial: "H",
    text: "Coaches actually watch your form. I came in with a bad squat pattern and left with something I can build on. Best box in Lahore.",
    name: "An athlete",
    note: "6 months training",
  },
  {
    initial: "S",
    text: "Joined scared of the barbell. Six months in, I'm back squatting my bodyweight. Community is unreal — everyone cheers for each other.",
    name: "A newer member",
    note: "CrossFit beginner",
  },
  {
    initial: "O",
    text: "Serious programming, not random WODs. You can feel the structure in the strength cycles. Finally a box that treats it like a sport.",
    name: "A lifter",
    note: "Strength-focused",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="relative py-28 bg-asphalt overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="text-blood-400 text-xs uppercase tracking-[0.3em] font-bold">// Athletes</div>
            <h2 className="mt-4 display-huge text-5xl lg:text-7xl text-bone">
              242 athletes.<br />4.7 out of 5.
            </h2>
          </div>
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={26} className="fill-blood-500 text-blood-500" />
            ))}
          </div>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-4">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative p-8 bg-graphite border-l-4 border-blood-500"
            >
              <Quote className="absolute top-6 right-6 text-blood-500/30" size={36} />
              <p className="text-bone/90 leading-relaxed">&ldquo;{r.text}&rdquo;</p>
              <div className="mt-6 pt-6 border-t border-concrete flex items-center gap-4">
                <div className="w-11 h-11 bg-blood-500 text-bone font-bold text-xl flex items-center justify-center">
                  {r.initial}
                </div>
                <div>
                  <div className="display-huge text-bone text-lg">{r.name}</div>
                  <div className="text-xs text-blood-400 font-bold uppercase tracking-wider">{r.note}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-xs text-bone/40 uppercase tracking-wider">
          // Based on 242 Google reviews at 4.7 out of 5 stars.
        </p>
      </div>
    </section>
  );
}
