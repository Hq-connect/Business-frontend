import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Calendar,
  Check,
  CheckSquare,
  FileText,
  Folder,
  KeyRound,
  Layers,
  MessageSquare,
  Search,
  Sparkles,
  Video,
} from "lucide-react";
import Logo from "../mockup/Logo";

const AUTO_STEP_MS = 3200;

/* Actual brand logos in crisp black-and-white monochrome */
const BRAND_LOGO_URLS = {
  communication: "https://img.icons8.com/ios-filled/50/18181b/slack-new.png",
  tasks: "https://cdn.simpleicons.org/jira/18181b",
  docs: "https://cdn.simpleicons.org/notion/18181b",
  meetings: "https://cdn.simpleicons.org/zoom/18181b",
  files: "https://cdn.simpleicons.org/googledrive/18181b",
  calendar: "https://cdn.simpleicons.org/googlecalendar/18181b",
  ai: "https://img.icons8.com/ios-filled/50/18181b/chatgpt.png",
};

function BrandLogo({ id, label, isSelected, FallbackIcon }) {
  const [failed, setFailed] = useState(false);

  if (failed || !BRAND_LOGO_URLS[id]) {
    return <FallbackIcon size={16} className="text-zinc-800" />;
  }

  return (
    <img
      src={BRAND_LOGO_URLS[id]}
      alt={`${label} logo`}
      width={18}
      height={18}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`h-[18px] w-[18px] object-contain grayscale transition-opacity duration-200 ${
        isSelected ? "opacity-100" : "opacity-65 group-hover:opacity-90"
      }`}
    />
  );
}

const REPLACED_STACK = [
  {
    id: "communication",
    tool: "Slack",
    friction: "Threads buried away from tasks",
    hqModule: "Messages",
    hqTag: "Real-time Channels",
    hqOutcome:
      "Turn any channel message into a tracked #HQ task in one /task command without leaving the thread.",
    HqIcon: MessageSquare,
  },
  {
    id: "tasks",
    tool: "Jira",
    friction: "Stale tickets nobody updates",
    hqModule: "Tasks & Projects",
    hqTag: "Execution Boards",
    hqOutcome:
      "Kanban boards, subtasks, and live status pills stay synced directly inside channels and docs.",
    HqIcon: CheckSquare,
  },
  {
    id: "docs",
    tool: "Notion",
    friction: "Specs disconnected from sprints",
    hqModule: "Docs & Wiki",
    hqTag: "Knowledge Base",
    hqOutcome:
      "Write multiplayer RFCs with live collaborator carets, inline code blocks, and margin comments.",
    HqIcon: FileText,
  },
  {
    id: "meetings",
    tool: "Zoom",
    friction: "External links and lost recordings",
    hqModule: "Meets",
    hqTag: "LiveKit HD Rooms",
    hqOutcome:
      "Launch HD video rooms, screen shares, and recorded sessions straight from any channel or calendar.",
    HqIcon: Video,
  },
  {
    id: "files",
    tool: "Google Drive",
    friction: "Scattered folder permissions",
    hqModule: "Cloud Files",
    hqTag: "R2 Cloud Storage",
    hqOutcome:
      "Centralize design assets, contracts, and exports with instant workspace-scoped sharing.",
    HqIcon: Folder,
  },
  {
    id: "calendar",
    tool: "Google Calendar",
    friction: "Schedules blind to task deadlines",
    hqModule: "Calendar",
    hqTag: "Unified Schedule",
    hqOutcome:
      "View recurring rooms, team availability, and private date scratchpads on one shared calendar.",
    HqIcon: Calendar,
  },
  {
    id: "ai",
    tool: "ChatGPT",
    friction: "Zero context on internal work",
    hqModule: "Ask HQ AI",
    hqTag: "Permission-Aware RAG",
    hqOutcome:
      "Query an assistant grounded in your own docs, tasks, and channels with strict tenant ACLs.",
    HqIcon: Sparkles,
  },
];

/* Exact Y centers in a 420-unit SVG viewBox matching the 7 equal-height rows */
const ROW_CENTERS_Y = [30, 90, 150, 210, 270, 330, 390];
const HUB_Y = 210;

export default function ConsolidationStrip() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [pausedByHover, setPausedByHover] = useState(false);
  const [inView, setInView] = useState(true);
  const sectionRef = useRef(null);
  const reduce = useReducedMotion();

  // Pause timer when scrolled out of viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Smooth automatic step progression
  useEffect(() => {
    if (reduce || pausedByHover || !inView) return undefined;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % REPLACED_STACK.length);
    }, AUTO_STEP_MS);
    return () => clearInterval(id);
  }, [reduce, pausedByHover, inView]);

  const activeItem = REPLACED_STACK[activeIndex] || REPLACED_STACK[0];
  const ActiveHqIcon = activeItem.HqIcon;

  return (
    <section
      ref={sectionRef}
      className="relative border-y border-zinc-200/80 bg-[#FAFAFA] py-20 sm:py-28 overflow-hidden"
    >
      <style>{`
        @keyframes hqFlowPulse {
          0% { stroke-dashoffset: 240; opacity: 0.25; }
          20% { opacity: 1; }
          85% { opacity: 1; }
          100% { stroke-dashoffset: 0; opacity: 0.25; }
        }
        .hq-conduit-pulse {
          stroke-dasharray: 46 200;
          animation: hqFlowPulse 1.6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        @keyframes hqProgressSweep {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        .hq-step-progress {
          transform-origin: left center;
          animation: hqProgressSweep ${AUTO_STEP_MS}ms linear forwards;
        }
      `}</style>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Centered Header */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] text-zinc-950 leading-[1.12]">
            Your team doesn&apos;t have a focus problem.{" "}
            <span className="text-zinc-400">It has a tab problem.</span>
          </h2>
          <p className="mt-4 text-base sm:text-[17px] text-zinc-500 leading-relaxed">
            Stop losing decisions across seven disconnected apps. HQ Connect
            unifies every conversation, task, doc, and meeting inside one fast
            workspace.
          </p>
        </motion.div>

        {/* Automatic Connected Stage */}
        <div
          onMouseEnter={() => setPausedByHover(true)}
          onMouseLeave={() => setPausedByHover(false)}
          className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-[1fr_152px_1fr] items-center gap-6 lg:gap-0"
        >
          {/* Left Card: 7 Equal-Height Tool Rows Matching Exact Conduit Coordinates */}
          <div className="relative z-10 rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-card">
            <div className="mb-3 flex items-center justify-between border-b border-zinc-100 px-1 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
                <span className="text-xs font-semibold text-zinc-900">
                  7 Fragmented Tools
                </span>
              </div>
              <span className="font-mono text-[10.5px] text-zinc-400">
                {pausedByHover ? "Paused" : "Auto-consolidating"}
              </span>
            </div>

            {/* Fixed 420px 7-row stack so every row aligns 1:1 with its SVG conduit */}
            <div className="grid grid-rows-7 h-[420px]">
              {REPLACED_STACK.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="group relative flex h-[60px] w-full items-center justify-between gap-3 rounded-xl px-3 text-left cursor-pointer focus:outline-none"
                  >
                    {/* Buttery Spring Background Highlight */}
                    {isSelected && (
                      <motion.div
                        layoutId="hqConsolidationActiveRow"
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 32,
                          mass: 0.75,
                        }}
                        className="absolute inset-0 rounded-xl bg-[#F4F4F5] ring-1 ring-zinc-200/80 overflow-hidden"
                      >
                        <span className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-r-full bg-[#DC2626]" />
                        {!reduce && !pausedByHover && (
                          <span
                            key={`prog-${activeIndex}`}
                            className="hq-step-progress absolute bottom-0 inset-x-0 h-[2px] bg-[#DC2626]/25"
                          />
                        )}
                      </motion.div>
                    )}

                    <div className="relative z-10 flex items-center gap-3 min-w-0 pl-0.5">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200 ${
                          isSelected
                            ? "border-zinc-300 bg-white shadow-2xs"
                            : "border-zinc-200/80 bg-zinc-50/70 group-hover:bg-white"
                        }`}
                      >
                        <BrandLogo
                          id={item.id}
                          label={item.tool}
                          isSelected={isSelected}
                          FallbackIcon={item.HqIcon}
                        />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[13px] font-semibold transition-colors duration-200 ${
                              isSelected
                                ? "text-zinc-950 line-through decoration-[#DC2626]/75 decoration-[1.5px]"
                                : "text-zinc-700"
                            }`}
                          >
                            {item.tool}
                          </span>
                          <span
                            className={`rounded px-1.5 py-0.2 text-[9.5px] font-medium transition-colors duration-200 ${
                              isSelected
                                ? "bg-red-50 text-[#DC2626]"
                                : "bg-zinc-100 text-zinc-400"
                            }`}
                          >
                            Replaced
                          </span>
                        </div>
                        <p className="truncate text-[11.5px] text-zinc-400">
                          {item.friction}
                        </p>
                      </div>
                    </div>

                    <ArrowRight
                      size={13.5}
                      className={`relative z-10 shrink-0 transition-all duration-200 ${
                        isSelected
                          ? "translate-x-0.5 text-[#DC2626]"
                          : "text-zinc-300 group-hover:text-zinc-500"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center Conduit Bridge (Desktop): Touches Both Cards Seamlessly */}
          <div className="hidden lg:flex relative z-0 h-[476px] -mx-3 flex-col items-center justify-end pb-4 pointer-events-none select-none">
            <svg
              viewBox="0 0 176 420"
              fill="none"
              preserveAspectRatio="none"
              className="h-[420px] w-full overflow-visible"
              aria-hidden="true"
            >
              {/* All 7 subtle structural conduits + smooth CSS crossfade on active line */}
              {ROW_CENTERS_Y.map((y, idx) => {
                const isCurrent = idx === activeIndex;
                const d = `M 0 ${y} C 56 ${y}, 56 ${HUB_Y}, 88 ${HUB_Y} L 176 ${HUB_Y}`;
                return (
                  <g key={y}>
                    <path
                      d={`M 0 ${y} C 56 ${y}, 56 ${HUB_Y}, 88 ${HUB_Y}`}
                      stroke="#E4E4E7"
                      strokeWidth="1.25"
                    />
                    <path
                      d={d}
                      stroke="#DC2626"
                      strokeWidth="2"
                      strokeLinecap="round"
                      className={`transition-opacity duration-500 ease-out ${
                        isCurrent ? "opacity-30" : "opacity-0"
                      }`}
                    />
                    {!reduce && isCurrent && (
                      <path
                        d={d}
                        stroke="#DC2626"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        className="hq-conduit-pulse"
                      />
                    )}
                  </g>
                );
              })}
              {/* Right output conduit into HQ Native Card */}
              <line
                x1="88"
                y1={HUB_Y}
                x2="176"
                y2={HUB_Y}
                stroke="#E4E4E7"
                strokeWidth="1.5"
              />
            </svg>

            {/* Central HQ Hub Node Centered Exactly on HUB_Y */}
            <div className="absolute left-1/2 top-[calc(100%-16px-210px)] -translate-x-1/2 -translate-y-1/2 flex h-13 w-13 items-center justify-center rounded-2xl bg-[#0A0A0A] shadow-[0_12px_28px_rgba(0,0,0,0.2)] ring-4 ring-[#FAFAFA]">
              <Logo iconOnly allWhite className="h-6 w-6" />
            </div>
          </div>

          {/* Right Column: Fixed-Height Unified HQ Card + 3 Architecture Tiles */}
          <div className="relative z-10 flex flex-col justify-between h-full gap-4">
            <div className="flex flex-1 flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-card text-left">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                    <Check size={12} strokeWidth={2.5} className="text-emerald-600" />
                    Built natively in HQ Connect
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400">
                    Replaces {activeItem.tool}
                  </span>
                </div>

                {/* Fixed-height animated spotlight slot prevents any vertical jump */}
                <div className="mt-5 min-h-[124px] flex flex-col justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeItem.id}
                      initial={
                        reduce
                          ? false
                          : { opacity: 0, y: 6, filter: "blur(2px)" }
                      }
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={
                        reduce
                          ? undefined
                          : { opacity: 0, y: -6, filter: "blur(2px)" }
                      }
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0A0A0A] text-white shadow-2xs">
                          <ActiveHqIcon size={18} />
                        </span>
                        <div>
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                            {activeItem.hqTag}
                          </p>
                          <h3 className="text-lg font-bold text-zinc-950 leading-tight">
                            {activeItem.hqModule}
                          </h3>
                        </div>
                      </div>

                      <p className="mt-3.5 text-[14px] text-zinc-600 leading-relaxed">
                        {activeItem.hqOutcome}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Spring-Animated Shared Data Layer Pills */}
              <div className="mt-4 pt-4 border-t border-zinc-100">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 mb-2.5">
                  Connected on one shared data layer
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {REPLACED_STACK.map((mod, idx) => {
                    const Icon = mod.HqIcon;
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`relative inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                          isCurrent
                            ? "text-white"
                            : "text-zinc-600 bg-zinc-50 border border-zinc-200/80 hover:bg-zinc-100"
                        }`}
                      >
                        {isCurrent && (
                          <motion.span
                            layoutId="hqConsolidationRightPill"
                            transition={{
                              type: "spring",
                              stiffness: 360,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-lg bg-[#18181B]"
                          />
                        )}
                        <span className="relative z-10 inline-flex items-center gap-1.5">
                          <Icon size={11.5} />
                          <span>{mod.hqModule}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 3 Architectural Consolidation Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
              <div className="rounded-xl border border-zinc-200/80 bg-white p-3.5">
                <KeyRound size={15} className="text-[#DC2626]" />
                <p className="mt-2 text-[12.5px] font-semibold text-zinc-950">
                  Single Auth &amp; ACL
                </p>
                <p className="mt-0.5 text-[11px] text-zinc-500 leading-snug">
                  One workspace login and role tree across every tool.
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200/80 bg-white p-3.5">
                <Layers size={15} className="text-[#DC2626]" />
                <p className="mt-2 text-[12.5px] font-semibold text-zinc-950">
                  Shared Context
                </p>
                <p className="mt-0.5 text-[11px] text-zinc-500 leading-snug">
                  Tasks, docs, and calls link directly inside channels.
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200/80 bg-white p-3.5">
                <Search size={15} className="text-[#DC2626]" />
                <p className="mt-2 text-[12.5px] font-semibold text-zinc-950">
                  Global ⌘K Jump
                </p>
                <p className="mt-0.5 text-[11px] text-zinc-500 leading-snug">
                  Reach any board, RFC, file, or room in one keystroke.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
