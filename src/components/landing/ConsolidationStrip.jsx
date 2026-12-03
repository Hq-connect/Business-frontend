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

/* Monochrome inline brand marks (zero external cookies or image waterfalls) */
function BrandLogo({ id, isSelected }) {
  const cls = `h-[17px] w-[17px] text-zinc-900 transition-opacity duration-200 ${
    isSelected ? "opacity-100" : "opacity-65 group-hover:opacity-90"
  }`;

  if (id === "communication") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cls}>
        <path d="M5.04 15.17a2.52 2.52 0 1 1-2.52-2.52h2.52v2.52zm1.27 0a2.52 2.52 0 1 1 5.04 0v6.31a2.52 2.52 0 1 1-5.04 0v-6.31zM8.83 5.04a2.52 2.52 0 1 1 2.52-2.52v2.52H8.83zm0 1.27a2.52 2.52 0 1 1 0 5.04H2.52a2.52 2.52 0 1 1 0-5.04h6.31zM18.96 8.83a2.52 2.52 0 1 1 2.52 2.52h-2.52V8.83zm-1.27 0a2.52 2.52 0 1 1-5.04 0V2.52a2.52 2.52 0 1 1 5.04 0v6.31zM15.17 18.96a2.52 2.52 0 1 1-2.52 2.52v-2.52h2.52zm0-1.27a2.52 2.52 0 1 1 0-5.04h6.31a2.52 2.52 0 1 1 0 5.04h-6.31z" />
      </svg>
    );
  }
  if (id === "tasks") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cls}>
        <path d="M11.53 2c0 2.4 1.97 4.35 4.35 4.35h1.78v1.7c0 2.4 1.94 4.34 4.34 4.35V2.84a.84.84 0 0 0-.84-.84h-9.63zM6.77 6.8a4.36 4.36 0 0 0 4.34 4.34h1.8v1.72a4.36 4.36 0 0 0 4.34 4.34V7.63a.84.84 0 0 0-.83-.83H6.77zM2 11.6a4.35 4.35 0 0 0 4.35 4.35h1.78v1.72c0 2.4 1.94 4.34 4.35 4.35v-9.57a.85.85 0 0 0-.85-.85H2z" />
      </svg>
    );
  }
  if (id === "docs") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cls}>
        <path d="M4.46 4.21c.74.6 1.02.56 2.41.46l13.11-.79c.28 0 .05-.28-.05-.33L17.75 1.9c-.65-.51-1.53-.65-2.64-.56L2.42 2.27c-.46.04-.56.28-.37.46l2.41 1.48zm.79 3.06v13.81c0 .74.37 1.02 1.21.97l14.41-.83c.83-.05.93-.56.93-1.16V6.4c0-.6-.23-.93-.74-.88l-15.06.88c-.56.05-.75.37-.75.87zm14.23.69c.09.42 0 .83-.42.88l-.7.14v10.2c-.6.33-1.16.51-1.62.51-.74 0-.93-.23-1.48-.93l-4.55-7.14v6.91l1.44.33s0 .83-1.16.83l-3.2.19c-.09-.19 0-.65.33-.74l.83-.23V9.81l-1.16-.09c-.09-.42.14-1.02.79-1.07l3.43-.23 4.73 7.23V9.25l-1.21-.14c-.09-.51.28-.88.74-.93l3.2-.22z" />
      </svg>
    );
  }
  if (id === "meetings") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cls}>
        <path d="M4.5 6.5A2.5 2.5 0 0 0 2 9v6.2A2.8 2.8 0 0 0 4.8 18h9.7a1.5 1.5 0 0 0 1.5-1.5V10.3A3.8 3.8 0 0 0 12.2 6.5H4.5zm13 3.7 3.35-2.25A.8.8 0 0 1 22 8.6v6.8a.8.8 0 0 1-1.15.65L17.5 13.8V10.2z" />
      </svg>
    );
  }
  if (id === "files") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cls}>
        <path d="M8.7 3.5h6.6l6.7 11.6-3.3 5.4H5.3L2 15.1 8.7 3.5zm.9 2.3-4.7 8.1h4.9l4.7-8.1H9.6zm6 1 4.4 7.7-2.2 3.7H7.3l2.1-3.7h7.7l-1.5-2.7z" />
      </svg>
    );
  }
  if (id === "calendar") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true" className={cls}>
        <rect x="3" y="4" width="18" height="17" rx="3" />
        <path d="M3 9h18M8 2.5v3M16 2.5v3" strokeLinecap="round" />
        <text x="12" y="17.5" textAnchor="middle" fill="currentColor" stroke="none" fontSize="8" fontWeight="700">31</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className={cls}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 6.2v11.6M6.9 9.1l10.2 5.8M17.1 9.1 6.9 14.9" strokeLinecap="round" />
    </svg>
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
    hqTag: "HD Video Rooms",
    hqOutcome:
      "Launch HD video rooms, screen shares, and recorded sessions straight from any channel or calendar.",
    HqIcon: Video,
  },
  {
    id: "files",
    tool: "Google Drive",
    friction: "Scattered folder permissions",
    hqModule: "Cloud Files",
    hqTag: "Cloud Storage",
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
    hqTag: "Contextual AI",
    hqOutcome:
      "Query an assistant grounded in your own docs, tasks, and channels with strict workspace permissions.",
    HqIcon: Sparkles,
  },
];

/* Exact Y centers in a 420-unit SVG viewBox matching the 7 equal-height rows */
const ROW_CENTERS_Y = [30, 90, 150, 210, 270, 330, 390];
const HUB_Y = 210;

export default function ConsolidationStrip() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [pausedByHover, setPausedByHover] = useState(false);
  const [inView, setInView] = useState(false);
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
            <span className="text-zinc-500">It has a tab problem.</span>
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
              <span className="font-mono text-[10.5px] text-zinc-500">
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
                          isSelected={isSelected}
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
                                ? "bg-red-50 text-red-700"
                                : "bg-zinc-100 text-zinc-600"
                            }`}
                          >
                            Replaced
                          </span>
                        </div>
                        <p className="truncate text-[11.5px] text-zinc-600">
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
                  <span className="font-mono text-[11px] text-zinc-500">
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
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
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
                <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 mb-2.5">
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
