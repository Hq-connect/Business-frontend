import { motion, useReducedMotion } from "motion/react";
import {
  Activity,
  Globe,
  Layers,
  Palette,
  Search,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

const FEATURES = [
  {
    tag: "10 MODULES",
    icon: Layers,
    title: "Unified Work Stack",
    desc: "Messaging, video rooms, docs, Kanban boards, cloud files, calendar, search, AI, analytics, and admin built into one product.",
    surface:
      "bg-[#FAFAFA] bg-[radial-gradient(#e4e4e7_1px,transparent_1px)] [background-size:16px_16px]",
  },
  {
    tag: "SHARED LAYER",
    icon: Zap,
    title: "Zero Context Switching",
    desc: "Turn channel messages into tracked tasks, launch rooms inside threads, and link specs directly to execution boards.",
    surface: "bg-white",
  },
  {
    tag: "⌘K GLOBAL",
    icon: Search,
    title: "Instant Keyboard Jump",
    desc: "Reach any task, document, channel thread, shared file, or recorded meeting moment in a single keystroke.",
    surface: "bg-white",
  },
  {
    tag: "SUBDOMAIN",
    icon: Globe,
    title: "Dedicated Workspace URL",
    desc: "Provision your own <team>.hqconnect.xyz address in 60 seconds with isolated workspace storage and channels.",
    surface: "bg-gradient-to-br from-zinc-50 via-white to-red-50/30",
  },
  {
    tag: "BRAND STUDIO",
    icon: Palette,
    title: "Custom Theme & Logos",
    desc: "Tailor every canvas, sidebar rail, card, button, and accent color alongside your company logos in light or dark mode.",
    surface: "bg-gradient-to-br from-zinc-50 via-white to-zinc-100/60",
  },
  {
    tag: "ACCESS CONTROL",
    icon: ShieldCheck,
    title: "Granular Role Permissions",
    desc: "Manage Owner, Admin, and Member access across spaces, private channels, folders, and workspace settings.",
    surface: "bg-white",
  },
  {
    tag: "CONTEXT AI",
    icon: Sparkles,
    title: "Permission-Aware AI",
    desc: "Summarize discussions, draft specs, and answer project questions grounded strictly in work each member can access.",
    surface: "bg-white",
  },
  {
    tag: "GOVERNANCE",
    icon: Activity,
    title: "Live Velocity & Audit Log",
    desc: "Spot delivery bottlenecks from real board activity while keeping a filterable log of role, theme, and sharing events.",
    surface:
      "bg-[#FAFAFA] bg-[radial-gradient(#e4e4e7_1px,transparent_1px)] [background-size:16px_16px]",
  },
];

export default function FeatureGrid() {
  const reduce = useReducedMotion();

  return (
    <section
      id="capabilities"
      className="py-24 sm:py-32 bg-white scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (Vertical Stack, No Eyebrow) */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12 sm:mb-16 text-left"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.03em] text-zinc-950 leading-[1.12]">
            Built to replace sprawl,{" "}
            <span className="text-zinc-400">engineered for daily speed.</span>
          </h2>
          <p className="mt-3.5 text-base sm:text-[17px] text-zinc-500 leading-relaxed">
            Every module shares one permission model, one search index, and one
            real-time data layer from day one.
          </p>
        </motion.div>

        {/* Architectural 4x2 Bento Capability Grid */}
        <div className="rounded-2xl border border-zinc-200/90 overflow-hidden shadow-card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: i * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group relative flex flex-col p-7 sm:p-8 text-left transition-colors duration-200 ${feature.surface} border-b border-zinc-200/80 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0 lg:[&:nth-child(-n+4)]:border-b lg:[&:nth-child(n+5)]:border-b-0 sm:odd:border-r lg:border-r lg:[&:nth-child(4n)]:border-r-0`}
              >
                {/* Left-Edge Hover Accent Bar */}
                <span className="pointer-events-none absolute left-0 top-8 h-6 w-[3px] rounded-r-full bg-zinc-200 group-hover:bg-[#DC2626] group-hover:h-9 transition-all duration-200" />

                {/* Subtle Hover Wash */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-zinc-50/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Top Row: Icon Box + Mono Tag */}
                <div className="relative z-10 flex items-center justify-between gap-2 mb-6">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200/90 bg-white text-zinc-700 group-hover:border-zinc-300 group-hover:text-zinc-950 transition-colors shadow-2xs">
                    <Icon size={17} strokeWidth={1.85} />
                  </span>
                  <span className="font-mono text-[9.5px] font-semibold tracking-wider text-zinc-400 group-hover:text-[#DC2626] transition-colors">
                    {feature.tag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="relative z-10 text-[15.5px] font-bold tracking-tight text-zinc-950 mb-2 group-hover:translate-x-0.5 transition-transform duration-200">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="relative z-10 text-[13.5px] text-zinc-500 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
