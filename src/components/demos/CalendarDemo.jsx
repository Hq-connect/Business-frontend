import {
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Globe,
  PanelRight,
  Plus,
  Repeat,
  Save,
  Video,
} from "lucide-react";
import AnimatedCursor from "./AnimatedCursor";
import { useDemoTimeline } from "./useDemoTimeline";
import { useSmoothTypewriter } from "./useSmoothTypewriter";

const NOTE_TEXT = "Review v2.4 release checklist before 4 PM sync";

const INITIAL_STATE = {
  noteFocused: false,
  noteTyping: false,
  noteSaved: false,
  meetScheduled: false,
  cursor: { x: 520, y: 260, visible: false },
};

const REDUCED_STATE = {
  noteFocused: false,
  noteTyping: false,
  noteSaved: true,
  meetScheduled: true,
};

const FULL_STEPS = [
  { at: 350, cursor: { x: 540, y: 260, visible: true } },
  {
    at: 950,
    cursor: { target: "cal-scratchpad", anchorX: 0.35, anchorY: 0.42 },
  },
  {
    at: 1650,
    cursor: {
      target: "cal-scratchpad",
      anchorX: 0.35,
      anchorY: 0.42,
      pressed: true,
    },
    patch: { noteFocused: true, noteTyping: true },
  },
  {
    at: 3150,
    cursor: { target: "cal-save-note", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 3850,
    cursor: {
      target: "cal-save-note",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { noteFocused: false, noteTyping: false, noteSaved: true },
  },
  {
    at: 5000,
    cursor: { target: "cal-schedule-meet", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 5800,
    cursor: {
      target: "cal-schedule-meet",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { meetScheduled: true },
  },
  {
    at: 8200,
    cursor: { x: 480, y: 320, visible: false },
  },
];

const COMPACT_STEPS = [
  { at: 350, cursor: { x: 220, y: 180, visible: true } },
  {
    at: 1100,
    cursor: { target: "cal-today-cell", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 1850,
    cursor: {
      target: "cal-today-cell",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { noteSaved: true },
  },
  {
    at: 3400,
    cursor: { target: "cal-schedule-meet", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 4200,
    cursor: {
      target: "cal-schedule-meet",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { meetScheduled: true },
  },
  {
    at: 8000,
    cursor: { x: 340, y: 260, visible: false },
  },
];

const CALENDAR_WEEKS = [
  [
    { day: "29", muted: true },
    { day: "30", muted: true },
    { day: "1" },
    { day: "2", today: true },
    { day: "3" },
    { day: "4" },
    { day: "5" },
  ],
  [
    { day: "6" },
    { day: "7", event: { title: "Sprint Sync", time: "12:00 PM" } },
    { day: "8", event: { title: "Design Crit", time: "4 PM" } },
    { day: "9" },
    { day: "10" },
    { day: "11" },
    { day: "12" },
  ],
  [
    { day: "13" },
    { day: "14", event: { title: "Sprint Sync", time: "12:00 PM" } },
    { day: "15", event: { title: "Design Crit", time: "4 PM" } },
    { day: "16" },
    { day: "17" },
    { day: "18" },
    { day: "19" },
  ],
  [
    { day: "20" },
    { day: "21", event: { title: "Sprint Sync", time: "12:00 PM" } },
    { day: "22", event: { title: "Design Crit", time: "4 PM" } },
    { day: "23" },
    { day: "24" },
    { day: "25" },
    { day: "26" },
  ],
];

const DAYS_HEADER = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

export default function CalendarDemo({
  active = true,
  compact = false,
  onCycleComplete,
}) {
  const { containerRef, cursor, state, resetting, paused } = useDemoTimeline({
    steps: compact ? COMPACT_STEPS : FULL_STEPS,
    initialState: INITIAL_STATE,
    reducedMotionState: REDUCED_STATE,
    loopMs: compact ? 8600 : 9200,
    active,
    onCycleComplete,
  });

  const typedNote = useSmoothTypewriter(NOTE_TEXT, {
    typing: state.noteTyping && !paused,
    done: state.noteSaved,
    initialChars: 0,
    charMs: 24,
  });

  const scheduledCount =
    (state.meetScheduled ? 1 : 0) + (state.noteSaved ? 1 : 0);

  return (
    <div
      ref={containerRef}
      data-resetting={resetting ? "true" : "false"}
      className={`hq-demo-scene relative flex flex-col bg-[#FAFAFA] p-3.5 gap-3 ${
        compact ? "h-[372px]" : "h-full"
      } ${paused ? "hq-demo-paused" : ""}`}
    >
      {state.noteSaved && !state.meetScheduled && (
        <div className="hq-arrive absolute top-3 right-4 z-30 flex items-center gap-2 rounded-xl border border-emerald-200 bg-[#ECFDF5] px-3.5 py-2 text-[11.5px] font-medium text-emerald-800 shadow-md">
          <CheckCircle2 size={14} className="text-emerald-600" />
          <span>Scratchpad note saved for Dec 2</span>
        </div>
      )}

      {/* Top Control Card */}
      <div className="shrink-0 rounded-2xl border border-zinc-200/85 bg-white px-4 py-2.5 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-zinc-800">
              <ChevronLeft size={12} className="text-zinc-400" />
              <span>Today</span>
              <ChevronRight size={12} className="text-zinc-400" />
            </div>
            <h3 className="text-[16px] sm:text-[18px] font-bold tracking-tight text-zinc-950">
              December 2026
            </h3>
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] text-zinc-500">
              <Globe size={10} />
              asia/calcutta
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 text-[11px] font-medium">
              <span className="rounded-md bg-white px-2.5 py-0.5 font-semibold text-zinc-950 shadow-2xs">
                Month
              </span>
              <span className="px-2.5 py-0.5 text-zinc-500">Week</span>
              <span className="px-2.5 py-0.5 text-zinc-500">Day</span>
            </div>

            <span className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-zinc-800">
              <Plus size={11.5} />
              Add Event
            </span>

            <button
              type="button"
              data-demo-target="cal-schedule-meet"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#18181B] px-3 py-1.5 text-[11px] font-semibold text-white shadow-2xs"
            >
              <Video size={12} />
              Schedule Meet
            </button>

            {!compact && (
              <span className="hidden lg:flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-500">
                <PanelRight size={13} />
              </span>
            )}
          </div>
        </div>

        {!compact && (
          <div className="mt-2.5 flex items-center justify-between border-t border-zinc-100 pt-2 text-[10.5px]">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 font-semibold uppercase tracking-wider text-zinc-400 text-[9.5px]">
                Show:
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 font-medium text-zinc-700">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-500" />
                Meetings
                <span className="font-mono text-zinc-400">
                  {state.meetScheduled ? 1 : 0}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 font-medium text-zinc-700">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" />
                Recurring
                <span className="font-mono text-zinc-400">8</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 font-medium text-zinc-700">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
                Events
                <span className="font-mono text-zinc-400">0</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 font-medium text-zinc-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-700" />
                Notes
                <span className="font-mono text-zinc-400">
                  {state.noteSaved ? 1 : 0}
                </span>
              </span>
            </div>

            <span className="hidden xl:inline text-zinc-400">
              Click any date cell to inspect agenda or jot down notes
            </span>
          </div>
        )}
      </div>

      {/* Main Split */}
      <div className="flex flex-1 min-h-0 gap-3 overflow-hidden">
        <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-2xs">
          <div className="grid grid-cols-7 border-b border-zinc-200/80 bg-zinc-50/50">
            {DAYS_HEADER.map((d) => (
              <div
                key={d}
                className={`py-2 text-center text-[10px] font-semibold tracking-wider ${
                  d === "WED"
                    ? "border-t-2 border-t-zinc-950 text-zinc-950 bg-white"
                    : "text-zinc-400"
                }`}
              >
                {d}
              </div>
            ))}
          </div>

          <div className="grid flex-1 grid-cols-7 grid-rows-4 divide-x divide-y divide-zinc-100">
            {CALENDAR_WEEKS.flat().map((cell, idx) => (
              <div
                key={idx}
                data-demo-target={cell.today ? "cal-today-cell" : undefined}
                className={`flex flex-col justify-between p-1.5 text-left ${
                  cell.today ? "bg-zinc-50/70" : "bg-white"
                }`}
              >
                <div>
                  {cell.today ? (
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-zinc-950 text-[10.5px] font-bold text-white">
                      {cell.day}
                    </span>
                  ) : (
                    <span
                      className={`text-[10.5px] font-semibold ${
                        cell.muted ? "text-zinc-300" : "text-zinc-700"
                      }`}
                    >
                      {cell.day}
                    </span>
                  )}
                </div>

                {cell.event && (
                  <div className="mt-1 flex items-center justify-between gap-1 truncate rounded border border-zinc-200/90 border-l-2 border-l-zinc-900 bg-zinc-50 px-1.5 py-0.5 text-[9px]">
                    <span className="inline-flex items-center gap-0.5 truncate font-semibold text-zinc-800">
                      <Repeat size={8} className="shrink-0 text-zinc-500" />
                      <span className="truncate">{cell.event.title}</span>
                    </span>
                    <span className="hidden xl:inline shrink-0 font-mono text-[8.5px] text-zinc-400">
                      {cell.event.time}
                    </span>
                  </div>
                )}

                {cell.today && state.meetScheduled && (
                  <div className="hq-pop mt-1 flex items-center justify-between gap-1 truncate rounded border border-emerald-200 border-l-2 border-l-emerald-600 bg-emerald-50/80 px-1.5 py-0.5 text-[9px] font-semibold text-emerald-900">
                    <span className="truncate">Release Sync</span>
                    <span className="font-mono text-[8.5px] text-emerald-700">
                      4 PM
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {!compact && (
          <div className="hidden md:flex w-[248px] lg:w-[268px] shrink-0 flex-col justify-between rounded-2xl border border-zinc-200/85 bg-white p-3.5 text-left shadow-2xs">
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-[13.5px] font-bold text-zinc-950">
                      Wednesday, Dec 2
                    </h4>
                    <span className="rounded-md bg-zinc-100 px-1.5 py-0.5 text-[9.5px] font-semibold text-zinc-600">
                      Today
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[10px] text-zinc-400">
                    2026 · {scheduledCount} scheduled items
                  </p>
                </div>
                <span className="inline-flex items-center gap-0.5 rounded-lg border border-zinc-200 px-1.5 py-1 text-zinc-500">
                  <CalendarIcon size={11} />
                  <ChevronDown size={10} />
                </span>
              </div>

              <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between text-[9.5px] font-bold uppercase tracking-wider text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <Clock size={10.5} />
                    Day Agenda
                  </span>
                  <span className="rounded-full bg-zinc-100 px-1.5 py-0.2 font-mono text-zinc-600">
                    {state.meetScheduled ? 1 : 0}
                  </span>
                </div>

                {state.meetScheduled ? (
                  <div className="hq-arrive rounded-xl border border-zinc-200 bg-zinc-50/70 p-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11.5px] font-semibold text-zinc-900">
                        v2.4 Release Sync
                      </span>
                      <span className="rounded bg-emerald-50 px-1.5 py-0.2 font-mono text-[9px] font-semibold text-emerald-700">
                        4:00 PM
                      </span>
                    </div>
                    <p className="mt-0.5 text-[10px] text-zinc-500">
                      LiveKit Room · HQ-302
                    </p>
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-zinc-200 py-4 px-2 text-center">
                    <p className="text-[11.5px] font-semibold text-zinc-800">
                      Clear day
                    </p>
                    <p className="mt-0.5 text-[10px] text-zinc-400">
                      No meetings or events on Dec 2.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4">
                <div className="mb-1.5 flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-wider text-zinc-400">
                  <FileText size={10.5} />
                  <span>Date Scratchpad</span>
                </div>

                <div
                  data-demo-target="cal-scratchpad"
                  className={`min-h-[82px] rounded-xl border-2 p-2.5 text-[11px] leading-relaxed transition-colors ${
                    state.noteFocused
                      ? "border-zinc-400 bg-white text-zinc-900"
                      : "border-zinc-200/90 bg-white text-zinc-700"
                  }`}
                >
                  {typedNote ? (
                    <span>
                      {typedNote}
                      {state.noteFocused && <span className="hq-input-caret" />}
                    </span>
                  ) : (
                    <span className="text-zinc-400">
                      Jot down agenda notes or reminders for Dec 2...
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between pt-1">
              <span className="text-[10px] text-zinc-400">Private note</span>
              <button
                type="button"
                data-demo-target="cal-save-note"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#18181B] px-3 py-1.5 text-[11px] font-semibold text-white shadow-2xs"
              >
                <Save size={11} />
                Save Note
              </button>
            </div>
          </div>
        )}
      </div>

      <AnimatedCursor name="Elena" color="#DC2626" cursor={cursor} />
    </div>
  );
}
