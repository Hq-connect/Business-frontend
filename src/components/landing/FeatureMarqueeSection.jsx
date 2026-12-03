import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Calendar,
  CheckSquare,
  FileText,
  Folder,
  MessageSquare,
  Sparkles,
  Video,
} from "lucide-react";
import ConstellationBackground from "./ConstellationBackground";
import MeetsDemo from "../demos/MeetsDemo";
import DriveDemo from "../demos/DriveDemo";
import AiDemo from "../demos/AiDemo";
import TasksDemo from "../demos/TasksDemo";
import ChatDemo from "../demos/ChatDemo";
import DocsDemo from "../demos/DocsDemo";
import CalendarDemo from "../demos/CalendarDemo";

const DEMO_CARDS = [
  {
    id: "meetings",
    title: "Video Meets",
    badge: "CORE",
    description:
      "HD video rooms with screen sharing, recording, and instant room chat.",
    href: "/services/meetings",
    Icon: Video,
    iconBoxClass: "bg-rose-50 text-[#DC2626] border-rose-200/70",
    DemoComponent: MeetsDemo,
  },
  {
    id: "filesharing",
    title: "Files",
    badge: "CORE",
    description:
      "Centralized cloud storage with folders, instant link permissions, and grid views.",
    href: "/services/filesharing",
    Icon: Folder,
    iconBoxClass: "bg-amber-50 text-amber-700 border-amber-200/70",
    DemoComponent: DriveDemo,
  },
  {
    id: "ai",
    title: "AI Chat",
    badge: "AI",
    description:
      "Chat with a permission-aware AI trained on your workspace docs, boards, and threads.",
    href: "/services/ai",
    Icon: Sparkles,
    iconBoxClass: "bg-sky-50 text-sky-600 border-sky-200/70",
    DemoComponent: AiDemo,
  },
  {
    id: "tasks",
    title: "Tasks & Boards",
    badge: "CORE",
    description:
      "Kanban boards, inline subtasks, and priority filters built for fast execution.",
    href: "/services/tasks",
    Icon: CheckSquare,
    iconBoxClass: "bg-zinc-100 text-zinc-900 border-zinc-200/90",
    DemoComponent: TasksDemo,
  },
  {
    id: "communication",
    title: "Team Chat",
    badge: "CORE",
    description:
      "Real-time channels with live polls and /task commands that turn threads into work.",
    href: "/services/communication",
    Icon: MessageSquare,
    iconBoxClass: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
    DemoComponent: ChatDemo,
  },
  {
    id: "docs",
    title: "Docs & Wiki",
    badge: "CORE",
    description:
      "Multiplayer technical RFCs and wikis with live collaborator carets and comments.",
    href: "/services/docs",
    Icon: FileText,
    iconBoxClass: "bg-purple-50 text-purple-700 border-purple-200/70",
    DemoComponent: DocsDemo,
  },
  {
    id: "calendar",
    title: "Calendar",
    badge: "CORE",
    description:
      "Unified team schedule with recurring meeting series and private date scratchpads.",
    href: "/services/calendar",
    Icon: Calendar,
    iconBoxClass: "bg-orange-50 text-orange-700 border-orange-200/70",
    DemoComponent: CalendarDemo,
  },
];

function MarqueeFeatureCard({ card, isClone = false }) {
  const { title, badge, description, href, Icon, iconBoxClass, DemoComponent } =
    card;
  const isAi = badge === "AI";

  return (
    <div
      aria-hidden={isClone ? "true" : undefined}
      inert={isClone ? "" : undefined}
      className="group relative w-[86vw] max-w-[520px] sm:w-[490px] lg:w-[520px] shrink-0 pr-6"
    >
      {/* Card Header Row (Exact Edworking layout: Icon + Title + CORE/AI Pill + Arrow) */}
      <Link
        to={href}
        tabIndex={isClone ? -1 : 0}
        className="flex items-center justify-between gap-2.5 focus:outline-none"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${iconBoxClass}`}
          >
            <Icon size={15} strokeWidth={2} />
          </span>
          <h3 className="truncate text-[15.5px] font-bold tracking-tight text-zinc-950 group-hover:text-[#DC2626] transition-colors">
            {title}
          </h3>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span
            className={`rounded-full px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wider border ${
              isAi
                ? "border-sky-200 bg-sky-50 text-sky-700"
                : "border-zinc-200 bg-zinc-100/90 text-zinc-600"
            }`}
          >
            {badge}
          </span>
          <ArrowRight
            size={13.5}
            className="text-zinc-500 group-hover:translate-x-0.5 group-hover:text-zinc-900 transition-all"
          />
        </div>
      </Link>

      {/* Description */}
      <p className="mt-2 mb-4 line-clamp-2 text-left text-[13.5px] text-zinc-500 leading-relaxed">
        {description}
      </p>

      {/* Live Interactive Cursor-Animated Product Window */}
      <div className="relative overflow-hidden rounded-2xl border border-zinc-200/95 bg-white shadow-demo-frame transition-[border-color,box-shadow] duration-200 group-hover:border-zinc-300">
        <div aria-hidden="true">
          <DemoComponent compact active />
        </div>
        <Link
          to={href}
          tabIndex={isClone ? -1 : 0}
          aria-label={`Explore ${title}`}
          className="absolute inset-0 z-20 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
        />
      </div>
    </div>
  );
}

export default function FeatureMarqueeSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="features"
      className="relative w-full bg-white py-24 sm:py-32 overflow-hidden scroll-mt-20"
    >
      {/* Top-Right 48px Architectural Grid + Drifting Grayscale Portrait Constellation */}
      <ConstellationBackground />

      {/* Centered Header (Exact Edworking typography & spacing) */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 text-center mb-12 sm:mb-14"
      >
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.03em] text-zinc-950">
          Everything your team needs
        </h2>
        <p className="mt-3.5 text-base sm:text-[17px] text-zinc-500 leading-relaxed max-w-lg mx-auto">
          Core productivity tools and AI-powered features, each with a live
          demo.
        </p>
      </motion.div>

      {/* Edge-Faded Seamless Infinite Marquee (Pauses smoothly on hover/focus) */}
      <div
        className={`relative z-10 w-full ${
          reduce
            ? "overflow-x-auto px-4 sm:px-8 pb-4"
            : "hq-feature-marquee overflow-hidden py-2"
        }`}
      >
        <div
          className={
            reduce
              ? "flex gap-2 w-max"
              : "hq-feature-marquee-track items-start pl-4"
          }
          style={{ "--marquee-duration": "135s" }}
        >
          {DEMO_CARDS.map((card) => (
            <MarqueeFeatureCard key={card.id} card={card} />
          ))}

          {/* Duplicate Track for Seamless Infinite -50% Loop */}
          {!reduce &&
            DEMO_CARDS.map((card) => (
              <MarqueeFeatureCard
                key={`${card.id}-clone`}
                card={card}
                isClone
              />
            ))}
        </div>
      </div>
    </section>
  );
}

