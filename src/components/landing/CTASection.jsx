import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const SETUP_ITEMS = [
  "Dedicated .hqconnect.xyz URL",
  "All 10 modules built in",
  "60-second setup",
];

export default function CTASection() {
  const reduce = useReducedMotion();

  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-zinc-200/95 bg-[#FAFAFA] px-6 py-16 sm:px-12 sm:py-24 text-center shadow-card">
          {/* Subtle 48px Architectural Hairline Grid with Radial Fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-75"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(9, 9, 11, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(9, 9, 11, 0.045) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage:
                "radial-gradient(ellipse 80% 70% at 50% 25%, #000 20%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 80% 70% at 50% 25%, #000 20%, transparent 100%)",
            }}
          />

          <div className="relative z-10 max-w-3xl mx-auto">
            <motion.h2
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-[-0.035em] text-zinc-950 leading-[1.08]"
            >
              Bring your entire team into{" "}
              <span className="text-zinc-400">one unified workspace.</span>
            </motion.h2>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-5 text-base sm:text-lg text-zinc-500 max-w-2xl mx-auto leading-relaxed"
            >
              Launch your dedicated subdomain with chat, video rooms, docs,
              boards, files, calendar, and AI ready in seconds.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.55,
                delay: 0.16,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3"
            >
              <Link
                to="/onboard"
                className="inline-flex items-center justify-center whitespace-nowrap px-7 py-3.5 text-sm font-semibold text-white bg-[#09090B] hover:bg-zinc-800 active:scale-[0.98] transition-all duration-150 rounded-lg shadow-sm cursor-pointer"
              >
                Start free workspace
              </Link>
              <Link
                to="/#features"
                className="group inline-flex items-center justify-center whitespace-nowrap gap-2 px-6 py-3.5 text-sm font-medium text-zinc-700 bg-white hover:bg-zinc-50 hover:text-zinc-950 border border-zinc-200/90 active:scale-[0.98] transition-all duration-150 rounded-lg"
              >
                <span>Explore all modules</span>
                <ArrowRight
                  size={15}
                  strokeWidth={2}
                  className="text-zinc-400 group-hover:text-[#DC2626] group-hover:translate-x-0.5 transition-all duration-150"
                />
              </Link>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-[13px] font-medium text-zinc-600"
            >
              {SETUP_ITEMS.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2
                    size={14}
                    strokeWidth={2.25}
                    className="text-emerald-600 shrink-0"
                  />
                  <span>{item}</span>
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
