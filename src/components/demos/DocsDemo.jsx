import {
  Bold,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Cloud,
  FileText,
  Highlighter,
  ImageIcon,
  Italic,
  MessageSquare,
  Share2,
  Smile,
} from "lucide-react";
import AnimatedCursor from "./AnimatedCursor";
import { useDemoTimeline } from "./useDemoTimeline";
import { useSmoothTypewriter } from "./useSmoothTypewriter";

const COLLAB_TEXT = "confirms workspace member permissions";

const INITIAL_STATE = {
  collabTyping: false,
  collabDone: false,
  selected: false,
  showToolbar: false,
  boldApplied: false,
  commentOpen: false,
  saving: false,
  cursor: { x: 280, y: 240, visible: false },
};

const REDUCED_STATE = {
  collabTyping: false,
  collabDone: true,
  selected: false,
  showToolbar: false,
  boldApplied: true,
  commentOpen: true,
  saving: false,
};

const STEPS = [
  {
    at: 300,
    cursor: { x: 260, y: 250, visible: true },
    patch: { collabTyping: true, saving: true },
  },
  {
    at: 950,
    cursor: { target: "doc-highlight-span", anchorX: 0.15, anchorY: 0.5 },
  },
  {
    at: 1750,
    cursor: {
      target: "doc-highlight-span",
      anchorX: 0.9,
      anchorY: 0.5,
      drag: true,
    },
    patch: { selected: true },
  },
  {
    at: 2650,
    cursor: {
      target: "doc-highlight-span",
      anchorX: 0.85,
      anchorY: 0.5,
      drag: false,
    },
    patch: {
      showToolbar: true,
      saving: false,
      collabTyping: false,
      collabDone: true,
    },
  },
  {
    at: 3450,
    cursor: { target: "doc-bubble-bold", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 4150,
    cursor: {
      target: "doc-bubble-bold",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { boldApplied: true, showToolbar: false, selected: false },
  },
  {
    at: 5100,
    cursor: { target: "doc-margin-comment", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 5850,
    cursor: {
      target: "doc-margin-comment",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { commentOpen: true },
  },
  {
    at: 8200,
    cursor: { x: 420, y: 310, visible: false },
  },
];

export default function DocsDemo({
  active = true,
  compact = false,
  onCycleComplete,
}) {
  const { containerRef, cursor, state, resetting, paused } = useDemoTimeline({
    steps: STEPS,
    initialState: INITIAL_STATE,
    reducedMotionState: REDUCED_STATE,
    loopMs: 9000,
    active,
    onCycleComplete,
  });

  const collabStream = useSmoothTypewriter(COLLAB_TEXT, {
    typing: state.collabTyping && !paused,
    done: state.collabDone,
    initialChars: 8,
    charMs: 36,
  });

  return (
    <div
      ref={containerRef}
      data-resetting={resetting ? "true" : "false"}
      className={`hq-demo-scene relative flex flex-col bg-white ${
        compact ? "h-[372px]" : "h-full"
      } ${paused ? "hq-demo-paused" : ""}`}
    >
      {/* Document Top Sub-Bar */}
      <div className="flex h-11 shrink-0 items-center justify-between border-b border-zinc-200/80 px-4">
        <div className="flex items-center gap-2 min-w-0">
          <ChevronLeft size={14} className="shrink-0 text-zinc-400" />
          <FileText size={14} className="shrink-0 text-zinc-500" />
          <span className="truncate text-[12px] font-semibold text-zinc-900 max-w-[200px] sm:max-w-[320px]">
            Product Launch Specification: Q4 Release Plan
          </span>
          {state.saving ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-400">
              <Cloud size={11} className="animate-pulse" />
              Saving...
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600">
              <CheckCircle2 size={11} />
              Saved
            </span>
          )}
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <div className="flex -space-x-1">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-[9.5px] font-bold text-emerald-800 ring-2 ring-white">
              SM
            </span>
            <span className="hidden sm:inline-flex h-6 w-6 items-center justify-center rounded-full bg-orange-100 text-[9.5px] font-bold text-[#DC2626] ring-2 ring-white">
              SD
            </span>
          </div>
          {compact ? (
            <button
              type="button"
              data-demo-target="doc-margin-comment"
              className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[10.5px] font-medium transition-colors ${
                state.commentOpen
                  ? "border-orange-200 bg-orange-50 text-[#DC2626]"
                  : "border-zinc-200 bg-white text-zinc-600"
              }`}
            >
              <MessageSquare size={11} />
              {state.commentOpen ? "1 Comment" : "Comment"}
            </button>
          ) : (
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-zinc-600">
              <Clock size={12} className="text-zinc-400" />
              History
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#09090B] px-2.5 py-1 text-[11px] font-semibold text-white">
            <Share2 size={11} />
            Share
          </span>
        </div>
      </div>

      {/* Main Editor Canvas */}
      <div className="relative flex flex-1 items-start justify-center overflow-hidden px-5 sm:px-10 py-5">
        <div className="w-full max-w-2xl text-left">
          {!compact && (
            <div className="mb-3 flex items-center gap-3 text-[11px] text-zinc-400">
              <span className="inline-flex items-center gap-1">
                <ImageIcon size={11.5} />
                Add cover
              </span>
              <span className="inline-flex items-center gap-1">
                <Smile size={11.5} />
                Change icon
              </span>
            </div>
          )}

          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-zinc-600 border border-zinc-200/70">
            <FileText size={22} strokeWidth={1.75} />
          </div>

          <h2
            className={`font-bold tracking-tight text-zinc-950 leading-[1.15] ${
              compact ? "text-lg" : "text-xl sm:text-[26px]"
            }`}
          >
            Product Launch Specification: Q4 Release Plan
          </h2>

          <h4 className="mt-4 sm:mt-5 text-[13.5px] sm:text-[14.5px] font-bold text-zinc-900">
            1. Workspace Access &amp; Launch Readiness
          </h4>

          {/* Floating Formatting Bubble Menu */}
          {state.showToolbar && (
            <div className="hq-pop absolute top-[148px] left-16 z-30 flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 p-1 text-white shadow-xl">
              <button
                type="button"
                data-demo-target="doc-bubble-bold"
                className="rounded px-1.5 py-0.5 hover:bg-zinc-800"
              >
                <Bold size={12} />
              </button>
              <span className="rounded px-1.5 py-0.5 text-zinc-300">
                <Italic size={12} />
              </span>
              <span className="rounded px-1.5 py-0.5 text-zinc-300">
                <Highlighter size={12} />
              </span>
            </div>
          )}

          <p className="mt-2 text-[12px] sm:text-[12.5px] leading-relaxed text-zinc-600">
            All shared documents inside{" "}
            <strong className="font-semibold text-zinc-900">
              HQ Connect Spaces
            </strong>{" "}
            must{" "}
            <span
              data-demo-target="doc-highlight-span"
              data-selected={state.selected ? "true" : "false"}
              className={`hq-doc-selection ${
                state.boldApplied
                  ? "font-semibold text-zinc-950 bg-amber-50/70 px-0.5 rounded"
                  : "text-zinc-700"
              }`}
            >
              enforce mandatory tenant and channel boundaries
            </span>{" "}
            before external link sharing:
          </p>

          {/* Bullet List with Smooth Non-Reflowing Collaborator Typing Line */}
          <ul className="mt-3 space-y-2.5 pl-4 text-[12px] sm:text-[12.5px] leading-relaxed text-zinc-700 list-disc">
            <li>
              <strong className="font-semibold text-zinc-900">
                Team Scope:
              </strong>{" "}
              Verified per organization space (
              <code className="rounded border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 font-mono text-[10.5px] text-zinc-800">
                workspace-scope
              </code>
              ) with instant sync across devices.
            </li>

            <li>
              <div>
                <strong className="font-semibold text-zinc-900">
                  Role Controls:
                </strong>{" "}
                Document sharing honors{" "}
                <code className="rounded border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 font-mono text-[10.5px] text-zinc-800">
                  Owner / Admin
                </code>
              </div>
              {/* Dedicated non-wrapping line so the collaborator caret glides forward without line-wrap jumps */}
              <div className="mt-0.5 flex items-center whitespace-nowrap overflow-hidden">
                <span className="font-mono text-[11px] text-zinc-800">
                  {collabStream}
                </span>
                <span className="ml-0.5 inline-block h-3.5 w-[2px] bg-teal-600" />
                <span className="ml-1 inline-flex shrink-0 items-center rounded-full bg-teal-600 px-2 py-0.2 text-[9.5px] font-semibold text-white shadow-2xs">
                  ▸ Subhranil M.
                </span>
              </div>
            </li>
          </ul>
        </div>

        {/* Right Margin Comment Button / Active Thread Card */}
        {!compact && (
          <div className="hidden lg:flex w-44 shrink-0 flex-col items-end pt-28 pl-4">
            <button
              type="button"
              data-demo-target="doc-margin-comment"
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                state.commentOpen
                  ? "border-orange-200 bg-orange-50 text-[#DC2626]"
                  : "border-zinc-200 bg-white text-zinc-600 shadow-2xs hover:bg-zinc-50"
              }`}
            >
              <MessageSquare size={11.5} />
              Comment
            </button>

            {state.commentOpen && (
              <div className="hq-arrive mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50/90 p-2.5 text-left shadow-sm">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#DC2626] text-[8.5px] font-bold text-white">
                    SD
                  </span>
                  <span className="text-[10.5px] font-semibold text-zinc-900">
                    Subham
                  </span>
                </div>
                <p className="mt-1 text-[10.5px] text-zinc-600 leading-snug">
                  Approved for Thursday release cut with design team.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      <AnimatedCursor name="Subham" color="#DC2626" cursor={cursor} />
    </div>
  );
}
