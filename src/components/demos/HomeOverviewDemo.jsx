import {
  Calendar,
  Check,
  FileText,
  Info,
  Lightbulb,
  Plus,
  Send,
  Sparkles,
} from "lucide-react";
import AnimatedCursor from "./AnimatedCursor";
import { useDemoTimeline } from "./useDemoTimeline";
import { useSmoothTypewriter } from "./useSmoothTypewriter";

const PROMPT_TEXT = "Summarize V2 Architecture RFC and list action items";

const INITIAL_STATE = {
  typing: false,
  aiSummaryVisible: false,
  taskChecked: false,
  meetScheduled: false,
  cursor: { x: 420, y: 210, visible: false },
};

const REDUCED_STATE = {
  typing: false,
  aiSummaryVisible: true,
  taskChecked: true,
  meetScheduled: true,
};

const STEPS = [
  { at: 300, cursor: { x: 420, y: 210, visible: true } },
  // 1. Click "Summarize my latest document" suggestion pill -> smooth character stream
  {
    at: 900,
    cursor: { target: "home-pill-summarize", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 1600,
    cursor: {
      target: "home-pill-summarize",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { typing: true },
  },
  // 2. Click Send icon inside AI prompt bar once stream finishes
  {
    at: 3000,
    cursor: { target: "home-ai-send", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 3650,
    cursor: {
      target: "home-ai-send",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { typing: false, aiSummaryVisible: true },
  },
  // 3. Check off item in YOUR WORK
  {
    at: 4750,
    cursor: { target: "home-work-check", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 5450,
    cursor: {
      target: "home-work-check",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { taskChecked: true },
  },
  // 4. Click "+ Schedule Meet" in UPCOMING EVENTS
  {
    at: 6450,
    cursor: { target: "home-schedule-btn", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 7150,
    cursor: {
      target: "home-schedule-btn",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { meetScheduled: true },
  },
  {
    at: 8600,
    cursor: { x: 520, y: 420, visible: false },
  },
];

const RECENT_DOCS = [
  {
    title: "V2 Architecture RFC: Hybrid RAG",
    type: "Doc",
    time: "Updated 2h ago",
    icon: "doc",
  },
  {
    title: "Q4 Product Strategy & OKRs",
    type: "Doc",
    time: "Updated 5h ago",
    icon: "idea",
  },
  {
    title: "API Gateway Security Checklist",
    type: "Doc",
    time: "Yesterday",
    icon: "doc",
  },
  {
    title: "Customer Onboarding Playbook",
    type: "Doc",
    time: "2 days ago",
    icon: "doc",
  },
];

export default function HomeOverviewDemo({ active = true, onCycleComplete }) {
  const { containerRef, cursor, state, resetting, paused } = useDemoTimeline({
    steps: STEPS,
    initialState: INITIAL_STATE,
    reducedMotionState: REDUCED_STATE,
    loopMs: 9300,
    active,
    onCycleComplete,
  });

  const typedPrompt = useSmoothTypewriter(PROMPT_TEXT, {
    typing: state.typing && !paused,
    done: false,
    initialChars: 0,
    charMs: 22,
  });

  return (
    <div
      ref={containerRef}
      data-resetting={resetting ? "true" : "false"}
      className={`hq-demo-scene relative flex h-full w-full flex-col justify-between overflow-hidden bg-white px-5 sm:px-8 py-5 ${
        paused ? "hq-demo-paused" : ""
      }`}
    >
      {/* Top Centered Greeting + AI Prompt Bar + Quick Pills */}
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center pt-1">
        <h3 className="text-xl sm:text-[25px] font-bold tracking-tight text-zinc-950">
          Good afternoon, Subham
        </h3>
        <p className="mt-1 text-[12.5px] text-zinc-500">
          Ask anything or tell HQ Connect what you need
        </p>

        {/* Pill AI Input Box with 4-Color Dot Cluster */}
        <div className="mt-4 flex w-full max-w-xl items-center justify-between gap-3 rounded-2xl border border-zinc-200/90 bg-zinc-50/70 px-4 py-2.5 shadow-[0_2px_10px_rgba(16,24,40,0.04)]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="grid grid-cols-2 gap-0.5 shrink-0">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
            </span>
            <span className="truncate text-[12.5px] text-left">
              {typedPrompt ? (
                <span className="font-medium text-zinc-900">
                  {typedPrompt}
                  <span className="hq-input-caret" />
                </span>
              ) : (
                <span className="text-zinc-400">Ask HQ AI anything...</span>
              )}
            </span>
          </div>

          <button
            type="button"
            data-demo-target="home-ai-send"
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
              typedPrompt
                ? "bg-[#18181B] text-white"
                : "text-zinc-400 hover:bg-zinc-200/60"
            }`}
          >
            <Send size={13} />
          </button>
        </div>

        {/* 2 Rows of Quick Action Suggestion Pills */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
          <button
            type="button"
            data-demo-target="home-pill-summarize"
            className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-medium text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50"
          >
            Summarize my latest document
          </button>
          <span className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-medium text-zinc-600">
            Create a task
          </span>
          <span className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-medium text-zinc-600">
            Schedule an appointment
          </span>
        </div>
        <div className="mt-1.5 hidden sm:flex flex-wrap items-center justify-center gap-1.5">
          <span className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-medium text-zinc-600">
            What are my priorities this week?
          </span>
          <span className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-medium text-zinc-600">
            Draft sprint release notes
          </span>
        </div>

        {/* Instant AI Response Banner */}
        {state.aiSummaryVisible && (
          <div className="hq-arrive mt-3 flex w-full max-w-xl items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-left text-[11.5px]">
            <div className="flex items-center gap-2 min-w-0">
              <Sparkles size={13} className="shrink-0 text-[#DC2626]" />
              <span className="truncate text-zinc-800">
                <strong className="font-semibold text-zinc-950">RFC Summary:</strong>{" "}
                Tenant ACL pre-filtering via gRPC AuthService cuts query latency by 38%.
              </span>
            </div>
            <span className="shrink-0 rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-700 border border-zinc-200">
              2 actions
            </span>
          </div>
        )}
      </div>

      {/* Middle 2-Column Asymmetric Split: YOUR WORK + UPCOMING EVENTS */}
      <div className="mx-auto mt-4 grid w-full max-w-4xl grid-cols-1 md:grid-cols-12 gap-4 text-left">
        <div className="md:col-span-7 flex flex-col">
          <div className="mb-2 flex items-center justify-between px-0.5">
            <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
              <span>Your Work</span>
              <Info size={11} className="text-zinc-400" />
            </span>
            <span className="text-[11px] font-medium text-zinc-500">View all</span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200/90 bg-white px-3.5 py-2.5 shadow-2xs">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  data-demo-target="home-work-check"
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    state.taskChecked
                      ? "border-emerald-500 bg-emerald-500 text-white"
                      : "border-zinc-300 bg-white"
                  }`}
                >
                  {state.taskChecked && <Check size={10} strokeWidth={3} />}
                </button>
                <span
                  className={`truncate text-[12px] font-medium transition-colors ${
                    state.taskChecked
                      ? "line-through text-zinc-400"
                      : "text-zinc-900"
                  }`}
                >
                  Enforce ACL token cache in Docs service
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="inline-flex items-center gap-1 text-[10.5px] text-zinc-500">
                  <span className="flex h-4 w-4 items-center justify-center rounded bg-[#FAE8FF] text-[9px] font-bold text-[#86198F]">
                    H
                  </span>
                  <span className="hidden sm:inline">Hq Connect</span>
                </span>
                <span className="font-mono text-[10.5px] font-medium text-[#DC2626]">
                  Today
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200/90 bg-white px-3.5 py-2.5 shadow-2xs">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="h-4 w-4 shrink-0 rounded-full border border-zinc-300 bg-white" />
                <span className="truncate text-[12px] font-medium text-zinc-800">
                  Ship recurring calendar sync webhook
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="inline-flex items-center gap-1 text-[10.5px] text-zinc-500">
                  <span className="flex h-4 w-4 items-center justify-center rounded bg-[#FAE8FF] text-[9px] font-bold text-[#86198F]">
                    H
                  </span>
                  <span className="hidden sm:inline">Hq Connect</span>
                </span>
                <span className="font-mono text-[10.5px] text-zinc-400">
                  Tomorrow
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-5 flex flex-col">
          <div className="mb-2 flex items-center justify-between px-0.5">
            <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
              <span>Upcoming Events</span>
              <Info size={11} className="text-zinc-400" />
            </span>
            <span className="text-[11px] font-medium text-zinc-500">All meets</span>
          </div>

          <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-zinc-200/90 bg-zinc-50/50 p-3.5 text-center">
            {state.meetScheduled ? (
              <div className="hq-arrive flex w-full items-center justify-between rounded-lg border border-zinc-200 bg-white p-2.5 text-left shadow-2xs">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span className="text-[12px] font-semibold text-zinc-900">
                      Architecture Design Sync
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[10.5px] text-zinc-500">
                    Today · 4:00 PM · Room HQ-209
                  </p>
                </div>
                <span className="rounded-md bg-[#18181B] px-2 py-1 text-[10px] font-semibold text-white">
                  Join
                </span>
              </div>
            ) : (
              <>
                <p className="text-[12px] font-semibold text-zinc-800">
                  No meetings left today
                </p>
                <p className="mt-0.5 text-[11px] text-zinc-400">
                  Meetings scheduled for today appear here.
                </p>
                <button
                  type="button"
                  data-demo-target="home-schedule-btn"
                  className="mt-2.5 inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-zinc-800 shadow-2xs hover:bg-zinc-50"
                >
                  <Plus size={11} />
                  Schedule Meet
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Row: RECENT ACTIVITY 4-Card Grid */}
      <div className="mx-auto mt-4 hidden sm:block w-full max-w-4xl text-left">
        <div className="mb-2 flex items-center justify-between px-0.5">
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
            <Calendar size={11} className="text-zinc-400" />
            <span>Recent Activity</span>
          </span>
          <span className="text-[11px] font-medium text-zinc-500">Open Docs</span>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {RECENT_DOCS.map((doc) => (
            <div
              key={doc.title}
              className="overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-2xs"
            >
              <div className="flex h-12 items-center justify-center border-b border-zinc-100 bg-zinc-50/80">
                {doc.icon === "idea" ? (
                  <Lightbulb size={18} className="text-amber-500" />
                ) : (
                  <FileText size={18} className="text-zinc-400" />
                )}
              </div>
              <div className="p-2.5">
                <p className="truncate text-[11.5px] font-semibold text-zinc-900">
                  {doc.title}
                </p>
                <div className="mt-1 flex items-center justify-between">
                  <span className="rounded bg-zinc-100 px-1.5 py-0.2 text-[9.5px] font-medium text-zinc-600">
                    {doc.type}
                  </span>
                  <span className="text-[9.5px] text-zinc-400">{doc.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AnimatedCursor name="Subham" color="#DC2626" cursor={cursor} />
    </div>
  );
}
