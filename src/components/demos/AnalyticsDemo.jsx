import { BarChart2, CheckCircle2, Download, TrendingUp } from "lucide-react";
import AnimatedCursor from "./AnimatedCursor";
import { useDemoTimeline } from "./useDemoTimeline";

const SPRINT_DATA = {
  label: "Current Sprint",
  kpis: [
    { label: "Completed", value: "18", delta: "+24%" },
    { label: "In Review", value: "4", delta: "Active" },
    { label: "Blockers", value: "1", delta: "Tracked" },
  ],
  bars: [
    { key: "done", label: "Done", count: 18, pct: 76, color: "bg-emerald-500" },
    { key: "review", label: "In Review", count: 4, pct: 38, color: "bg-[#DC2626]" },
    { key: "progress", label: "In Progress", count: 3, pct: 28, color: "bg-amber-500" },
    { key: "todo", label: "To Do", count: 2, pct: 16, color: "bg-zinc-400" },
  ],
};

const TREND_DATA = {
  label: "30-Day Trend",
  kpis: [
    { label: "Completed", value: "64", delta: "+38%" },
    { label: "In Review", value: "9", delta: "On pace" },
    { label: "Blockers", value: "0", delta: "Cleared" },
  ],
  bars: [
    { key: "done", label: "Done", count: 64, pct: 90, color: "bg-emerald-500" },
    { key: "review", label: "In Review", count: 9, pct: 46, color: "bg-[#DC2626]" },
    { key: "progress", label: "In Progress", count: 6, pct: 34, color: "bg-amber-500" },
    { key: "todo", label: "To Do", count: 3, pct: 18, color: "bg-zinc-400" },
  ],
};

const CONTRIBUTORS = [
  { initials: "SD", name: "Soumadeep", count: "24 shipped", bg: "bg-zinc-900" },
  { initials: "AK", name: "Alex", count: "21 shipped", bg: "bg-emerald-700" },
  { initials: "RP", name: "Riya", count: "19 shipped", bg: "bg-sky-700" },
];

const INITIAL_STATE = {
  range: "sprint",
  highlightedBar: null,
  exported: false,
  cursor: { x: 260, y: 120, visible: false },
};

const REDUCED_STATE = {
  range: "trend",
  highlightedBar: "review",
  exported: true,
};

const STEPS = [
  { at: 300, cursor: { x: 240, y: 110, visible: true } },
  {
    at: 950,
    cursor: { target: "analytics-cycle-toggle", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 1650,
    cursor: {
      target: "analytics-cycle-toggle",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { range: "trend" },
  },
  {
    at: 3000,
    cursor: { target: "analytics-row-review", anchorX: 0.45, anchorY: 0.5 },
  },
  {
    at: 3750,
    cursor: {
      target: "analytics-row-review",
      anchorX: 0.45,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { highlightedBar: "review" },
  },
  {
    at: 5000,
    cursor: { target: "analytics-export-btn", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 5750,
    cursor: {
      target: "analytics-export-btn",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { exported: true },
  },
  {
    at: 8200,
    cursor: { x: 420, y: 290, visible: false },
  },
];

export default function AnalyticsDemo({
  active = true,
  compact = false,
  onCycleComplete,
}) {
  const { containerRef, cursor, state, resetting, paused } = useDemoTimeline({
    steps: STEPS,
    initialState: INITIAL_STATE,
    reducedMotionState: REDUCED_STATE,
    loopMs: 9200,
    active,
    onCycleComplete,
  });

  const data = state.range === "trend" ? TREND_DATA : SPRINT_DATA;

  return (
    <div
      ref={containerRef}
      data-resetting={resetting ? "true" : "false"}
      className={`hq-demo-scene relative flex flex-col justify-between bg-white text-left ${
        compact ? "h-[372px]" : "h-full"
      } ${paused ? "hq-demo-paused" : ""}`}
    >
      {/* Export Toast */}
      {state.exported && (
        <div className="hq-arrive absolute top-12 right-4 z-40 flex items-center gap-2 rounded-xl border border-emerald-200 bg-[#ECFDF5] px-3 py-2 text-[11.5px] font-medium text-emerald-900 shadow-md">
          <CheckCircle2 size={14} className="shrink-0 text-emerald-600" />
          <span>Velocity report exported (CSV)</span>
        </div>
      )}

      {/* Top Insights Header */}
      <div className="flex h-11 shrink-0 items-center justify-between border-b border-zinc-200/80 px-4">
        <div className="flex items-center gap-2 min-w-0">
          <BarChart2 size={14} className="shrink-0 text-[#DC2626]" />
          <span className="truncate text-[12.5px] font-semibold text-zinc-950">
            Project Insights
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-[#ECFDF5] px-2 py-0.5 font-mono text-[9.5px] font-semibold text-emerald-700">
            <TrendingUp size={10} />
            Live
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            data-demo-target="analytics-cycle-toggle"
            className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-zinc-800"
          >
            {data.label}
          </button>
          <button
            type="button"
            data-demo-target="analytics-export-btn"
            className="inline-flex items-center gap-1 rounded-lg bg-[#09090B] px-2.5 py-1 text-[10.5px] font-semibold text-white"
          >
            <Download size={10.5} />
            <span className="hidden sm:inline">Export Report</span>
          </button>
        </div>
      </div>

      {/* Main Analytics Canvas */}
      <div className="flex-1 overflow-hidden bg-[#FAFAFA]/60 p-4 sm:p-5">
        <div
          className={`flex h-full flex-col justify-between gap-3 ${
            compact ? "" : "mx-auto w-full max-w-4xl"
          }`}
        >
        {/* 3 KPI Summary Cards */}
        <div className="grid grid-cols-3 gap-2.5">
          {data.kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl border border-zinc-200/90 bg-white p-3 shadow-2xs"
            >
              <p className="text-[10.5px] font-medium text-zinc-500">
                {kpi.label}
              </p>
              <div className="mt-1 flex items-baseline justify-between gap-1">
                <span className="font-mono text-lg sm:text-xl font-bold text-zinc-950 tabular-nums">
                  {kpi.value}
                </span>
                <span className="rounded-full bg-zinc-100 px-1.5 py-0.2 font-mono text-[9.5px] font-semibold text-zinc-600">
                  {kpi.delta}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Workflow Velocity Distribution */}
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-3.5 sm:p-4 shadow-2xs">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[11.5px] font-bold text-zinc-900">
              Workflow Execution Velocity
            </span>
            <span className="font-mono text-[10px] text-zinc-400">
              {state.highlightedBar === "review"
                ? "4 items awaiting review"
                : "Synced from board"}
            </span>
          </div>

          <div className="space-y-2">
            {data.bars.map((bar) => {
              const isHighlighted = state.highlightedBar === bar.key;
              return (
                <div
                  key={bar.key}
                  data-demo-target={
                    bar.key === "review" ? "analytics-row-review" : undefined
                  }
                  className={`grid grid-cols-12 items-center gap-2 rounded-lg px-2 py-1 text-[11px] transition-colors ${
                    isHighlighted
                      ? "bg-red-50/70 ring-1 ring-red-200"
                      : "bg-transparent"
                  }`}
                >
                  <span className="col-span-3 truncate font-medium text-zinc-700">
                    {bar.label}
                  </span>
                  <div className="col-span-7 h-2 overflow-hidden rounded-full bg-zinc-100">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${bar.color}`}
                      style={{ width: `${bar.pct}%` }}
                    />
                  </div>
                  <span className="col-span-2 text-right font-mono text-[10.5px] font-semibold text-zinc-700 tabular-nums">
                    {bar.count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Contributor Throughput */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-white px-3.5 py-2.5">
          <span className="text-[11px] font-semibold text-zinc-600">
            Team Throughput
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {CONTRIBUTORS.map((c) => (
              <span
                key={c.initials}
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-zinc-50 px-2 py-0.5 text-[10.5px] font-medium text-zinc-700"
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full text-[8px] font-bold text-white ${c.bg}`}
                >
                  {c.initials}
                </span>
                <span>{c.name}</span>
                <span className="font-mono text-[9.5px] text-zinc-400">
                  {c.count}
                </span>
              </span>
            ))}
          </div>
        </div>
        </div>
      </div>

      <AnimatedCursor name="Elena" color="#059669" cursor={cursor} />
    </div>
  );
}

