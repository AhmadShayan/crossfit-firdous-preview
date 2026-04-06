import { Flame } from "lucide-react";
import { business } from "../data";

export default function Footer() {
  return (
    <footer className="bg-asphalt border-t-2 border-blood-500 text-bone/70">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-blood-500 flex items-center justify-center">
                <Flame size={22} className="text-bone" />
              </div>
              <div>
                <div className="display-huge text-2xl text-bone">CROSSFIT</div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-blood-400 font-bold">
                  Firdous · Gulberg
                </div>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed max-w-xs">
              A real CrossFit box in Gulberg III, Lahore. 242 athletes strong.
              Drop in for your first WOD, on us.
            </p>
          </div>

          <div>
            <div className="text-blood-400 text-xs uppercase tracking-[0.3em] font-bold">// Location</div>
            <p className="mt-4 text-sm leading-relaxed">
              {business.address}<br />{business.hoursSummary}
            </p>
          </div>

          <div>
            <div className="text-blood-400 text-xs uppercase tracking-[0.3em] font-bold">// Contact</div>
            <div className="mt-4 space-y-2 text-sm">
              <a href={`tel:${business.phoneIntl}`} className="block hover:text-blood-400">{business.phone}</a>
              <a href={`https://wa.me/${business.phoneIntl}`} target="_blank" rel="noreferrer" className="block hover:text-blood-400">
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-concrete flex flex-col sm:flex-row justify-between gap-3 text-xs text-bone/40 uppercase tracking-wider">
          <div>&copy; {new Date().getFullYear()} Crossfit Gym Firdous Branch. All rights reserved.</div>
          <div>
            Preview designed by{" "}
            <a href="https://ahmasoft.com" className="text-blood-400 hover:text-bone">Ahmasoft</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
