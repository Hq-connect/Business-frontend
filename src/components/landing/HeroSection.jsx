import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import HeroWorkspaceStage from "../demos/HeroWorkspaceStage";

const ease = [0.16, 1, 0.3, 1];

export default function HeroSection() {
  const reduce = useReducedMotion();

  const fadeUp = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease },
        };

  return (
    <section className="relative min-h-[100dvh] flex flex-col items-center bg-transparent overflow-hidden pt-24 pb-16 sm:pb-24">
      <div className="relative z-10 flex flex-col items-center text-center max-w-[1380px] w-full mx-auto px-4 sm:px-6">
        {/* 1. Eyebrow */}
        <motion.div {...fadeUp(0)}>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-white/90 text-zinc-700 border border-zinc-200/90 shadow-2xs backdrop-blur-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
            Unified workspace for modern product teams
          </span>
        </motion.div>

        {/* 2. Headline */}
        <motion.h1
          {...fadeUp(0.08)}
          className="mt-5 text-4xl sm:text-5xl lg:text-[58px] font-semibold tracking-[-0.035em] text-zinc-950 leading-[1.07] max-w-4xl"
        >
          One workspace for your{" "}
          <span className="text-zinc-400">entire work stack.</span>
        </motion.h1>

        {/* 3. Subtext */}
        <motion.p
          {...fadeUp(0.16)}
          className="mt-4 text-base sm:text-lg text-zinc-500 leading-relaxed max-w-2xl"
        >
          Chat, Kanban tasks, multiplayer docs, HD video rooms, cloud files, and
          AI built natively into one workspace.
        </motion.p>

        {/* 4. CTAs */}
        <motion.div
          {...fadeUp(0.24)}
          className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Link
            to="/onboard"
            className="inline-flex items-center justify-center whitespace-nowrap px-6 py-3 text-sm font-semibold text-white bg-[#09090B] hover:bg-zinc-800 active:scale-[0.98] transition-all duration-150 rounded-lg shadow-sm cursor-pointer"
          >
            Start free workspace
          </Link>
          <Link
            to="/#features"
            className="group inline-flex items-center justify-center whitespace-nowrap gap-2 px-5 py-3 text-sm font-medium text-zinc-700 bg-white/90 hover:bg-zinc-50 hover:text-zinc-950 border border-zinc-200/90 active:scale-[0.98] transition-all duration-150 rounded-lg backdrop-blur-xs"
          >
            <span>Explore all modules</span>
            <ArrowRight
              size={15}
              strokeWidth={2}
              className="text-zinc-400 group-hover:text-[#DC2626] group-hover:translate-x-0.5 transition-all duration-150"
            />
          </Link>
        </motion.div>

        {/* Full-Width Interactive HQ Connect Workspace Stage */}
        <HeroWorkspaceStage />
      </div>
    </section>
  );
}
