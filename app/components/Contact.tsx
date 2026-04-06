"use client";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock, MessageCircle, Flame } from "lucide-react";
import { business } from "../data";

export default function Contact() {
  const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
    business.googleMapsQuery,
  )}&output=embed`;

  return (
    <section id="contact" className="relative py-28 bg-graphite overflow-hidden">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: "url(/photos/shot-4.jpg)" }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-between"
          >
            <div>
              <div className="text-blood-400 text-xs uppercase tracking-[0.3em] font-bold">// Drop In</div>
              <h2 className="mt-4 display-huge text-5xl lg:text-7xl text-bone">
                Walk in.<br />Leave stronger.
              </h2>
              <p className="mt-6 text-bone/70 text-lg leading-relaxed max-w-lg">
                Your first WOD is on us. Walk in any day of the week, talk to a
                coach, do the workout, see if it&apos;s for you. No pressure, no
                hard sell.
              </p>

              <div className="mt-10 space-y-5">
                <InfoRow icon={<MapPin size={20} />} label="The Box" value={business.address} />
                <InfoRow
                  icon={<Phone size={20} />}
                  label="Call / WhatsApp"
                  value={business.phone}
                  href={`tel:${business.phoneIntl}`}
                />
                <InfoRow icon={<Clock size={20} />} label="Open" value={business.hoursSummary} />
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={`tel:${business.phoneIntl}`}
                className="inline-flex items-center gap-3 bg-blood-500 hover:bg-blood-600 text-bone px-8 py-5 font-bold uppercase tracking-[0.15em] text-sm transition animate-glow"
              >
                <Flame size={18} /> Book Free WOD
              </a>
              <a
                href={`https://wa.me/${business.phoneIntl}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 border-2 border-bone/30 hover:border-blood-500 text-bone px-8 py-5 font-bold uppercase tracking-[0.15em] text-sm transition"
              >
                <MessageCircle size={18} /> WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative border-2 border-blood-500/30 min-h-[520px]"
          >
            <iframe
              src={mapsEmbed}
              className="absolute inset-0 w-full h-full grayscale contrast-125"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Crossfit Gym Firdous Branch on Google Maps"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const c = (
    <div className="flex items-start gap-4">
      <div className="flex-shrink-0 w-11 h-11 bg-concrete text-blood-400 flex items-center justify-center border-l-4 border-blood-500">
        {icon}
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-[0.25em] text-blood-400 font-bold">{label}</div>
        <div className="mt-1 text-bone font-bold">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href}>{c}</a> : c;
}
