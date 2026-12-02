import {
  CheckCircle2,
  FileText,
  Globe,
  Plus,
  Search,
  SendHorizontal,
  Sparkles,
} from "lucide-react";
import AnimatedCursor from "./AnimatedCursor";
import { useDemoTimeline } from "./useDemoTimeline";
import { useSmoothTypewriter } from "./useSmoothTypewriter";

const PROMPT_QUERY =
  "Summarize our V2 Architecture RFC and list open launch tasks";

const INITIAL_STATE = {
  phase: "empty", // 'empty' | 'typing' | 'thinking' | 'answered'
  hoveredStarter: false,
  tasksSynced: false,
  cursor: { x: 240, y: 220, visible: false },
};

const REDUCED_STATE = {
  phase: "answered",
  hoveredStarter: false,
  tasksSynced: true,
};

const STEPS = [
  { at: 350, cursor: { x: 220, y: 215, visible: true } },
  {
    at: 950,
    cursor: { target: "ai-starter-search", anchorX: 0.48, anchorY: 0.5 },
    patch: { hoveredStarter: true },
  },
  {
    at: 1650,
    cursor: {
      target: "ai-starter-search",
      anchorX: 0.48,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { phase: "typing", hoveredStarter: false },
  },
  {
    at: 3150,
    cursor: { target: "ai-send-btn", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 3800,
    cursor: {
      target: "ai-send-btn",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { phase: "thinking" },
  },
  {
    at: 4550,
    patch: { phase: "answered" },
  },
  {
    at: 5700,
    cursor: { target: "ai-sync-tasks", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 6450,
    cursor: {
      target: "ai-sync-tasks",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { tasksSynced: true },
  },
  {
    at: 8400,
    cursor: { x: 360, y: 290, visible: false },
  },
];

function AiClusterMark({ size = "sm" }) {
  const dot = size === "lg" ? "h-2.5 w-2.5" : "h-1.5 w-1.5";
  const gap = size === "lg" ? "gap-1" : "gap-0.5";
  return (
    <span className={`inline-grid grid-cols-2 ${gap} shrink-0`}>
      <span className={`${dot} rounded-full bg-amber-400`} />
      <span className={`${dot} rounded-full bg-[#DC2626]`} />
      <span className={`${dot} rounded-full bg-emerald-500`} />
      <span className={`${dot} rounded-full bg-sky-500`} />
    </span>
  );
}

export default function AiDemo({
  active = true,
  compact = false,
  onCycleComplete,
}) {
  const { containerRef, cursor, state, resetting, paused } = useDemoTimeline({
    steps: STEPS,
    initialState: INITIAL_STATE,
    reducedMotionState: REDUCED_STATE,
    loopMs: 9300,
    active,
    onCycleComplete,
  });

  const typed = useSmoothTypewriter(PROMPT_QUERY, {
    typing: state.phase === "typing" && !paused,
    done: false,
    initialChars: 0,
    charMs: 22,
  });

  return (
    <div
      ref={containerRef}
      data-resetting={resetting ? "true" : "false"}
      className={`hq-demo-scene relative flex flex-col bg-white ${
        compact ? "h-[372px]" : "h-full"
      } ${paused ? "hq-demo-paused" : ""}`}
    >
      <div className="flex h-11 shrink-0 items-center justify-between border-b border-zinc-200/80 px-4">
        <div className="flex items-center gap-2">
          <AiClusterMark size="sm" />
          <span className="text-[12.5px] font-semibold text-zinc-950">
            New chat
          </span>
          <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.2 font-mono text-[9.5px] text-zinc-500">
            Hybrid RAG
          </span>
        </div>
        <span className="flex h-6 w-6 items-center justify-center rounded-md text-zinc-500 hover:bg-zinc-100">
          <Plus size={14} />
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between overflow-hidden px-4 py-3.5">
        {state.phase === "empty" || state.phase === "typing" ? (
          <div className="my-auto flex flex-col items-center text-center">
            <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-2xl border border-zinc-200/80 bg-zinc-50/70 shadow-2xs">
              <AiClusterMark size="lg" />
            </div>
            <h4 className="text-[16px] font-bold tracking-tight text-zinc-950">
              How can I help you today?
            </h4>
            <p className="mt-1 max-w-xs text-[11.5px] text-zinc-500">
              Pick a starter to fill the input, grounded in your workspace docs and boards.
            </p>

            <div className="mt-4 grid w-full grid-cols-2 gap-2.5 text-left">
              <div
                data-demo-target="ai-starter-search"
                data-pose={state.hoveredStarter ? "hover" : undefined}
                className="hq-slot rounded-xl border border-zinc-200/90 bg-white p-3 shadow-2xs"
              >
                <Search size={13.5} className="text-zinc-500" />
                <p className="mt-2 text-[12px] font-semibold text-zinc-950">
                  Search in HQ Connect
                </p>
                <p className="mt-0.5 line-clamp-2 text-[10.5px] text-zinc-500 leading-snug">
                  Find tasks, RFCs, or files across all your spaces.
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200/90 bg-white p-3 shadow-2xs">
                <Globe size={13.5} className="text-zinc-500" />
                <p className="mt-2 text-[12px] font-semibold text-zinc-950">
                  Research &amp; compare
                </p>
                <p className="mt-0.5 line-clamp-2 text-[10.5px] text-zinc-500 leading-snug">
                  Synthesize specs, meeting notes, and sprint blockers.
                </p>
              </div>
            </div>
          </div>
        ) : state.phase === "thinking" ? (
          <div className="my-auto space-y-2.5 px-1 text-left">
            <div className="ml-auto max-w-[82%] rounded-2xl bg-[#F4F4F5] px-3.5 py-2 text-[11.5px] font-medium text-zinc-900">
              {PROMPT_QUERY}
            </div>
            <div className="flex items-center gap-2 text-[11.5px] text-zinc-500">
              <Sparkles size={13} className="text-[#DC2626] animate-spin" />
              <span>Reading V2 Architecture RFC &amp; #HQ sprint board...</span>
            </div>
            <div className="h-14 w-full rounded-xl hq-shimmer" />
          </div>
        ) : (
          <div className="hq-arrive flex flex-col gap-2.5 text-left">
            <div className="ml-auto max-w-[85%] rounded-2xl bg-[#F4F4F5] px-3 py-1.5 text-[11px] font-medium text-zinc-800">
              {PROMPT_QUERY}
            </div>

            <div className="rounded-xl border border-zinc-200/90 bg-zinc-50/60 p-3 shadow-2xs">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-zinc-950">
                  <AiClusterMark size="sm" />
                  HQ AI Summary
                </span>
                <span className="inline-flex items-center gap-1 rounded bg-white px-1.5 py-0.5 font-mono text-[9.5px] text-zinc-500 border border-zinc-200">
                  <FileText size={9.5} />
                  RFC-02 · Cited
                </span>
              </div>

              <p className="mt-1.5 text-[11.5px] text-zinc-700 leading-relaxed">
                Vector queries enforce{" "}
                <code className="rounded bg-white px-1 py-0.2 font-mono text-[10px] border border-zinc-200">
                  x-tenant-id
                </code>{" "}
                via gRPC AuthService before retrieval. Two launch items remain:
              </p>

              <div className="mt-2 space-y-1 text-[11px] text-zinc-800">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2
                    size={12}
                    className={
                      state.tasksSynced ? "text-emerald-600" : "text-zinc-400"
                    }
                  />
                  <span>Invalidate ACL Redis cache on role update</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2
                    size={12}
                    className={
                      state.tasksSynced ? "text-emerald-600" : "text-zinc-400"
                    }
                  />
                  <span>Tag v2.4 production build before Thursday</span>
                </div>
              </div>

              <div className="mt-2.5 flex items-center justify-between pt-2 border-t border-zinc-200/70">
                <button
                  type="button"
                  data-demo-target="ai-sync-tasks"
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[10.5px] font-semibold transition-colors ${
                    state.tasksSynced
                      ? "bg-[#ECFDF5] text-emerald-800 border border-emerald-200"
                      : "bg-[#18181B] text-white"
                  }`}
                >
                  {state.tasksSynced ? (
                    <>
                      <CheckCircle2 size={11} className="text-emerald-600" />
                      Synced to #HQ Board
                    </>
                  ) : (
                    <span>Create 2 tasks in #HQ</span>
                  )}
                </button>
                <span className="font-mono text-[9.5px] text-zinc-400">
                  ACL verified
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-zinc-50/70 px-3 py-2">
          <span className="truncate text-[11.5px] text-left">
            {typed ? (
              <span className="font-medium text-zinc-900">
                {typed}
                <span className="hq-input-caret" />
              </span>
            ) : (
              <span className="text-zinc-400">Ask HQ AI anything...</span>
            )}
          </span>
          <button
            type="button"
            data-demo-target="ai-send-btn"
            className={`flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-lg transition-colors ${
              typed ? "bg-[#18181B] text-white" : "bg-zinc-200/80 text-zinc-400"
            }`}
          >
            <SendHorizontal size={12} />
          </button>
        </div>
      </div>

      <AnimatedCursor name="Marcus" color="#059669" cursor={cursor} />
    </div>
  );
}
