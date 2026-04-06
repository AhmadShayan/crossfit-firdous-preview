"use client";
import { motion } from "framer-motion";

const shots = [
  { src: "/photos/shot-1.jpg", span: "md:col-span-2 md:row-span-2" },
  { src: "/photos/shot-2.jpg", span: "" },
  { src: "/photos/shot-3.jpg", span: "" },
  { src: "/photos/shot-4.jpg", span: "md:col-span-2" },
  { src: "/photos/shot-5.jpg", span: "md:row-span-2" },
  { src: "/photos/shot-6.jpg", span: "md:col-span-2" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative py-28 bg-graphite overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="text-blood-400 text-xs uppercase tracking-[0.3em] font-bold">// Inside the Box</div>
          <h2 className="mt-4 display-huge text-5xl lg:text-7xl text-bone max-w-3xl">
            Chalk dust. Iron. The smell of a hard session.
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-2">
          {shots.map((s, i) => (
            <motion.div
              key={s.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.07 }}
              whileHover={{ scale: 1.015 }}
              className={`relative overflow-hidden bg-cover bg-center border border-concrete ${s.span}`}
              style={{ backgroundImage: `url(${s.src})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-asphalt/70 via-transparent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
