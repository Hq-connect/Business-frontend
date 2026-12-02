import {
  CheckCircle2,
  CheckSquare,
  CornerDownLeft,
  FileText,
  Folder,
  MessageSquare,
  Search,
} from "lucide-react";
import AnimatedCursor from "./AnimatedCursor";
import { useDemoTimeline } from "./useDemoTimeline";
import { useSmoothTypewriter } from "./useSmoothTypewriter";

const SEARCH_QUERY = "oauth token";

const ALL_RESULTS = [
  {
    id: "hq-14",
    type: "Tasks",
    badge: "Task",
    badgeClass: "bg-red-50 text-[#DC2626] border-red-200/70",
    title: "HQ-14 · OAuth2 PKCE token rotation",
    meta: "Platform Core · In Review · Assigned to Soumadeep",
    Icon: CheckSquare,
  },
  {
    id: "doc-auth",
    type: "Docs",
    badge: "Doc",
    badgeClass: "bg-purple-50 text-purple-700 border-purple-200/70",
    title: "Gateway Auth Specification",
    meta: "Architecture Wiki · Updated 2h ago",
    Icon: FileText,
  },
  {
    id: "chat-ann",
    type: "Chats",
    badge: "Chat",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
    title: "#Announcement · Token rotation rollout scheduled",
    meta: "Alex Kumar · Today at 11:20 AM",
    Icon: MessageSquare,
  },
  {
    id: "file-sec",
    type: "Files",
    badge: "File",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200/70",
    title: "security-checklist-q4.pdf",
    meta: "Shared Drive · Security Folder",
    Icon: Folder,
  },
];

const INITIAL_STATE = {
  inputFocused: false,
  typing: false,
  filterType: "All",
  openedTop: false,
  cursor: { x: 160, y: 120, visible: false },
};

const REDUCED_STATE = {
  inputFocused: false,
  typing: false,
  filterType: "Tasks",
  openedTop: true,
};

const STEPS = [
  { at: 300, cursor: { x: 160, y: 110, visible: true } },
  {
    at: 850,
    cursor: { target: "search-input", anchorX: 0.3, anchorY: 0.5 },
  },
  {
    at: 1450,
    cursor: {
      target: "search-input",
      anchorX: 0.3,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { inputFocused: true, typing: true },
  },
  {
    at: 3150,
    cursor: { target: "search-filter-task", anchorX: 0.5, anchorY: 0.5 },
    patch: { typing: false },
  },
  {
    at: 3850,
    cursor: {
      target: "search-filter-task",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { filterType: "Tasks" },
  },
  {
    at: 5000,
    cursor: { target: "search-open-top", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 5750,
    cursor: {
      target: "search-open-top",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { openedTop: true },
  },
  {
    at: 8200,
    cursor: { x: 420, y: 290, visible: false },
  },
];

const FILTERS = ["All", "Tasks", "Docs", "Chats", "Files"];

export default function SearchDemo({
  active = true,
  compact = false,
  onCycleComplete,
}) {
  const { containerRef, cursor, state, resetting, paused } = useDemoTimeline({
    steps: STEPS,
    initialState: INITIAL_STATE,
    reducedMotionState: REDUCED_STATE,
    loopMs: 9100,
    active,
    onCycleComplete,
  });

  const typed = useSmoothTypewriter(SEARCH_QUERY, {
    typing: state.typing && !paused,
    done: !state.typing && (state.filterType !== "All" || state.openedTop),
    initialChars: 0,
    charMs: 52,
  });

  const hasQuery = Boolean(typed);
  const visibleResults = ALL_RESULTS.filter((item) => {
    if (state.filterType === "All") return true;
    return item.type === state.filterType;
  });

  return (
    <div
      ref={containerRef}
      data-resetting={resetting ? "true" : "false"}
      className={`hq-demo-scene relative flex flex-col justify-between bg-[radial-gradient(#e4e4e7_1px,transparent_1px)] [background-size:20px_20px] p-4 sm:p-6 ${
        compact ? "h-[372px]" : "h-full"
      } ${paused ? "hq-demo-paused" : ""}`}
    >
      {/* Top Shortcut Bar */}
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white/95 px-2.5 py-1 shadow-2xs">
          <span className="text-[11px] font-medium text-zinc-500 mr-0.5">
            Quick Jump
          </span>
          <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded border border-zinc-300 bg-zinc-50 px-1 font-mono text-[10px] font-bold text-zinc-800">
            ⌘
          </kbd>
          <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded border border-zinc-300 bg-zinc-50 px-1 font-mono text-[10px] font-bold text-zinc-800">
            K
          </kbd>
        </div>

        <span className="rounded-full border border-zinc-200 bg-white/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-zinc-500 shadow-2xs">
          10 modules indexed
        </span>
      </div>

      {/* Centered Command Search Modal */}
      <div className="my-auto mx-auto w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200/95 bg-white shadow-[0_24px_60px_-15px_rgba(0,0,0,0.12)] text-left">
        {/* Search Input Header */}
        <div
          data-demo-target="search-input"
          className={`flex items-center justify-between border-b px-4 py-3 transition-colors ${
            state.inputFocused ? "border-zinc-300 bg-zinc-50/40" : "border-zinc-100"
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Search size={15} className="shrink-0 text-[#DC2626]" />
            <span className="truncate text-[13px] font-medium text-zinc-950">
              {typed || (
                <span className="text-zinc-400">
                  Search tasks, docs, messages, and files...
                </span>
              )}
              {state.typing && <span className="hq-input-caret" />}
            </span>
          </div>
          <span className="shrink-0 rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-500">
            ESC
          </span>
        </div>

        {/* Filter Chips */}
        <div className="flex items-center gap-1.5 border-b border-zinc-100 bg-zinc-50/60 px-3.5 py-2 overflow-x-auto">
          {FILTERS.map((f) => {
            const isSelected = state.filterType === f;
            return (
              <button
                key={f}
                type="button"
                data-demo-target={f === "Tasks" ? "search-filter-task" : undefined}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors shrink-0 ${
                  isSelected
                    ? "bg-[#09090B] text-white"
                    : "bg-white text-zinc-600 border border-zinc-200/90"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        {/* Results List */}
        <div className="p-2.5 space-y-1.5 min-h-[196px]">
          {visibleResults.map((item, idx) => {
            const Icon = item.Icon;
            const isTop = idx === 0;
            return (
              <div
                key={item.id}
                className={`hq-arrive relative flex items-center justify-between gap-3 rounded-xl px-3 py-2 transition-colors ${
                  isTop && hasQuery
                    ? "bg-[#F4F4F5] ring-1 ring-zinc-200/80"
                    : "bg-white hover:bg-zinc-50"
                }`}
              >
                {isTop && hasQuery && (
                  <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#DC2626]" />
                )}

                <div className="flex items-center gap-2.5 min-w-0 pl-1">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700">
                    <Icon size={13.5} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] font-semibold text-zinc-900">
                      {item.title}
                    </p>
                    <p className="truncate text-[10.5px] text-zinc-400">
                      {item.meta}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span
                    className={`rounded-md border px-2 py-0.5 font-mono text-[9.5px] font-semibold ${item.badgeClass}`}
                  >
                    {item.badge}
                  </span>
                  {isTop && (
                    <button
                      type="button"
                      data-demo-target="search-open-top"
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors ${
                        state.openedTop
                          ? "bg-[#DC2626] text-white"
                          : "bg-white border border-zinc-200 text-zinc-700"
                      }`}
                    >
                      <CornerDownLeft size={10} />
                      Open
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Confirmation Footer */}
        {state.openedTop && (
          <div className="hq-arrive flex items-center justify-between border-t border-zinc-200/80 bg-[#ECFDF5] px-4 py-2 text-[11.5px] font-semibold text-emerald-900">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
              <span>Jumped to HQ-14 in Hq Connect Board</span>
            </span>
            <span className="font-mono text-[10px] text-emerald-700">
              Instant
            </span>
          </div>
        )}
      </div>

      <p className="text-center font-mono text-[10.5px] text-zinc-400">
        Permission-aware results scoped to each workspace member
      </p>

      <AnimatedCursor name="Maya" color="#7C3AED" cursor={cursor} />
    </div>
  );
}

