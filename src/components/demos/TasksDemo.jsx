import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  BarChart2,
  Calendar,
  ChevronDown,
  Kanban,
  List,
  Minus,
  MoreHorizontal,
  Plus,
  Search,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import AnimatedCursor from "./AnimatedCursor";
import { useDemoTimeline } from "./useDemoTimeline";

const INITIAL_STATE = {
  dragPhase: "in_progress", // 'in_progress' | 'lifted' | 'review'
  hoverCard: false,
  todoCreated: false,
  cursor: { x: 340, y: 260, visible: false },
};

const REDUCED_STATE = {
  dragPhase: "review",
  hoverCard: false,
  todoCreated: true,
};

const STEPS = [
  { at: 350, cursor: { x: 320, y: 240, visible: true } },
  // 1. Hover card in "In Progress"
  {
    at: 950,
    cursor: { target: "kanban-active-card", anchorX: 0.52, anchorY: 0.45 },
    patch: { hoverCard: true },
  },
  // 2. Lift card (tilted drag just like Screenshot 4!)
  {
    at: 1750,
    cursor: {
      target: "kanban-active-card",
      anchorX: 0.52,
      anchorY: 0.45,
      pressed: true,
      drag: true,
    },
    patch: { dragPhase: "lifted", hoverCard: false },
  },
  // 3. Glide across into "Review" column
  {
    at: 2450,
    cursor: {
      target: "kanban-review-col",
      anchorX: 0.5,
      anchorY: 0.42,
      drag: true,
    },
  },
  // 4. Drop into Review
  {
    at: 3450,
    cursor: {
      target: "kanban-review-col",
      anchorX: 0.5,
      anchorY: 0.42,
      drag: false,
    },
    patch: { dragPhase: "review" },
  },
  // 5. Move to "+ Create issue" inside empty To Do column and click
  {
    at: 4700,
    cursor: { target: "kanban-create-todo", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 5500,
    cursor: {
      target: "kanban-create-todo",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { todoCreated: true },
  },
  {
    at: 8300,
    cursor: { x: 480, y: 360, visible: false },
  },
];

function DraggableBugCard({ isGhost = false, hover = false, withTarget = false }) {
  return (
    <div
      data-demo-target={withTarget ? "kanban-active-card" : undefined}
      data-pose={hover ? "hover" : undefined}
      className={`hq-slot rounded-xl border bg-white p-3 text-left ${
        isGhost
          ? "w-[220px] border-zinc-300 shadow-2xl"
          : "w-full border-zinc-200/90 shadow-2xs"
      }`}
    >
      <div className="flex items-center justify-between gap-1">
        <div className="flex flex-wrap items-center gap-1">
          <span className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[9.5px] font-medium text-zinc-500 whitespace-nowrap shrink-0">
            HQ-14
          </span>
          <span className="rounded px-1.5 py-0.5 text-[9.5px] font-medium bg-red-50 text-[#DC2626] border border-red-200/70 whitespace-nowrap shrink-0">
            Frontend
          </span>
          <span className="rounded px-1.5 py-0.5 text-[9.5px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/70 whitespace-nowrap shrink-0">
            Backend
          </span>
        </div>
        <span className="inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[9.5px] font-medium bg-zinc-100 text-zinc-600 whitespace-nowrap shrink-0">
          <ArrowDown size={9} />
          Low
        </span>
      </div>

      <p className="mt-2 text-[12px] font-semibold text-zinc-900 leading-snug">
        Fix token cache sync in Docs service
      </p>
      <p className="mt-1 line-clamp-2 text-[10.5px] text-zinc-500 leading-relaxed">
        Ensure permission-aware ACL cache invalidates cleanly on role update.
      </p>

      <div className="mt-2.5 flex items-center justify-between">
        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#DC2626] whitespace-nowrap">
          <AlertCircle size={10.5} />
          Due Today · Nov 24
        </span>
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-700 text-[8.5px] font-semibold text-white shrink-0">
          AK
        </span>
      </div>
    </div>
  );
}

export default function TasksDemo({
  active = true,
  compact = false,
  onCycleComplete,
}) {
  const { containerRef, cursor, state, resetting, paused } = useDemoTimeline({
    steps: STEPS,
    initialState: INITIAL_STATE,
    reducedMotionState: REDUCED_STATE,
    loopMs: 9400,
    active,
    onCycleComplete,
  });

  const inProgressCount = state.dragPhase === "in_progress" ? 1 : 0;
  const reviewCount = state.dragPhase === "review" ? 2 : 1;
  const todoCount = state.todoCreated ? 1 : 0;

  return (
    <div
      ref={containerRef}
      data-resetting={resetting ? "true" : "false"}
      className={`hq-demo-scene relative flex flex-col bg-white ${
        compact ? "h-[372px]" : "h-full"
      } ${paused ? "hq-demo-paused" : ""}`}
    >
      {/* Row 1: Project Board Header (Exact Screenshot 4 layout) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 px-4 py-2.5">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-pink-100 text-[11px] font-bold text-pink-700 border border-pink-200/70">
              HC
            </span>
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <span className="text-[13.5px] font-bold text-zinc-950 leading-none">
                  Hq Connect
                </span>
                <span className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[9.5px] font-medium text-zinc-500">
                  HQ
                </span>
              </div>
              <div className="mt-1 flex items-center gap-1 text-[10.5px] text-zinc-500">
                <Kanban size={10.5} />
                <span className="font-medium text-zinc-700">Main Board</span>
                <ChevronDown size={10} />
                <span>· 14 issues</span>
              </div>
            </div>
          </div>

          {/* 3-Way Segmented Switcher: Board | List | Insights */}
          <div className="hidden sm:flex items-center rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 text-[11px] font-medium">
            <span className="inline-flex items-center gap-1 rounded-md bg-white px-2.5 py-1 text-zinc-950 shadow-2xs">
              <Kanban size={11} />
              Board
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 text-zinc-500">
              <List size={11} />
              List
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 text-zinc-500">
              <BarChart2 size={11} />
              Insights
            </span>
          </div>
        </div>

        {/* Right Actions: Overlapping Avatars + Members + Create Issue */}
        <div className="flex items-center gap-2">
          <div className="hidden lg:flex -space-x-1.5 mr-1">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-[9.5px] font-bold text-indigo-700 ring-2 ring-white">
              SJ
            </span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-rose-100 text-[9.5px] font-bold text-rose-700 ring-2 ring-white">
              SM
            </span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-700 text-[9.5px] font-bold text-white ring-2 ring-white">
              AK
            </span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-zinc-100 text-[9.5px] font-semibold text-zinc-600 ring-2 ring-white">
              +1
            </span>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-zinc-700">
            <Users size={12} />
            Members
          </span>

          <span className="inline-flex items-center gap-1 rounded-lg bg-[#09090B] px-3 py-1.5 text-[11px] font-semibold text-white">
            <Plus size={12} />
            Create Issue
          </span>
        </div>
      </div>

      {/* Row 2: Filter Strip (Exact Screenshot 4 layout) */}
      {!compact && (
        <div className="hidden sm:flex items-center justify-between gap-2 border-b border-zinc-100 bg-zinc-50/40 px-4 py-2 text-[11px]">
          <div className="flex items-center gap-1.5">
            <div className="flex w-44 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-zinc-400">
              <Search size={11.5} />
              <span>Filter issues...</span>
            </div>
            <span className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1 font-medium text-zinc-600 whitespace-nowrap shrink-0">
              Only My Issues
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 font-medium text-zinc-600 whitespace-nowrap shrink-0">
              Assignee: All
              <ChevronDown size={11} />
            </span>
            <span className="hidden lg:inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 font-medium text-zinc-600 whitespace-nowrap shrink-0">
              Priority
              <ChevronDown size={11} />
            </span>
            <span className="hidden xl:inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 font-medium text-zinc-600 whitespace-nowrap shrink-0">
              <SlidersHorizontal size={10.5} />
              Default (Manual)
              <ChevronDown size={11} />
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-1.5 text-zinc-400">
            <span className="text-[10.5px]">Assignee:</span>
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-100 text-[8.5px] font-bold text-indigo-700">
              SJ
            </span>
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-rose-100 text-[8.5px] font-bold text-rose-700">
              SM
            </span>
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-700 text-[8.5px] font-bold text-white">
              AK
            </span>
          </div>
        </div>
      )}

      {/* 4-Column Kanban Board (To Do, In Progress, Review, Done) */}
      <div
        className={`grid flex-1 gap-3 overflow-hidden bg-zinc-50/40 p-3.5 ${
          compact ? "grid-cols-2" : "grid-cols-2 lg:grid-cols-4"
        }`}
      >
        {/* Column 1: To Do */}
        {!compact && (
          <div className="hidden lg:flex flex-col justify-between rounded-xl border border-zinc-200/80 bg-zinc-100/55 p-2.5">
            <div>
              <div className="mb-2.5 flex items-center justify-between px-1">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-zinc-400" />
                  <span className="text-[12px] font-semibold text-zinc-900 whitespace-nowrap">
                    To Do
                  </span>
                  <span className="rounded-full bg-zinc-200/80 px-1.5 py-0.2 font-mono text-[10px] font-medium text-zinc-600">
                    {todoCount}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-zinc-400">
                  <Plus size={12} />
                  <MoreHorizontal size={12} />
                </div>
              </div>

              {state.todoCreated ? (
                <div className="hq-arrive rounded-xl border border-zinc-200/90 bg-white p-3 text-left shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[9.5px] font-medium text-zinc-500 whitespace-nowrap shrink-0">
                      HQ-15
                    </span>
                    <span className="inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[9.5px] font-semibold bg-amber-50 text-amber-700 border border-amber-200/70 whitespace-nowrap shrink-0">
                      <Minus size={9} />
                      Med
                    </span>
                  </div>
                  <p className="mt-2 text-[12px] font-semibold text-zinc-900">
                    Add rate-limit telemetry alerts
                  </p>
                  <div className="mt-2.5 flex items-center justify-between text-[10px] text-zinc-400">
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={10} /> Nov 28
                    </span>
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-100 text-[8.5px] font-bold text-indigo-700">
                      SJ
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300/90 bg-white/60 py-8 px-3 text-center">
                  <p className="text-[11px] text-zinc-400">No issues in To Do</p>
                  <button
                    type="button"
                    data-demo-target="kanban-create-todo"
                    className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-zinc-800 hover:text-[#DC2626]"
                  >
                    <Plus size={11} />
                    Create issue
                  </button>
                </div>
              )}
            </div>

            <div className="mt-2 flex items-center justify-center gap-1 border-t border-zinc-200/60 pt-2 text-[11px] font-medium text-zinc-500">
              <Plus size={11} />
              New Issue
            </div>
          </div>
        )}

        {/* Column 2: In Progress */}
        <div className="flex flex-col justify-between rounded-xl border border-zinc-200/80 bg-zinc-100/55 p-2.5">
          <div>
            <div className="mb-2.5 flex items-center justify-between px-1">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                <span className="text-[12px] font-semibold text-zinc-900 whitespace-nowrap">
                  In Progress
                </span>
                <span className="rounded-full bg-zinc-200/80 px-1.5 py-0.2 font-mono text-[10px] font-medium text-zinc-600">
                  {inProgressCount}
                </span>
              </div>
              <div className="flex items-center gap-1 text-zinc-400">
                <Plus size={12} />
                <MoreHorizontal size={12} />
              </div>
            </div>

            {state.dragPhase === "in_progress" && (
              <DraggableBugCard hover={state.hoverCard} withTarget />
            )}

            {state.dragPhase !== "in_progress" &&
              (compact && state.todoCreated ? (
                <div className="hq-arrive rounded-xl border border-zinc-200/90 bg-white p-3 text-left shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[9.5px] font-medium text-zinc-500 whitespace-nowrap shrink-0">
                      HQ-15
                    </span>
                    <span className="inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[9.5px] font-semibold bg-amber-50 text-amber-700 border border-amber-200/70 whitespace-nowrap shrink-0">
                      <Minus size={9} />
                      Med
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11.5px] font-semibold text-zinc-900">
                    Add rate-limit telemetry alerts
                  </p>
                </div>
              ) : (
                <div className="h-[118px] rounded-xl border border-dashed border-zinc-300/80 bg-white/40" />
              ))}
          </div>

          <div
            data-demo-target={compact ? "kanban-create-todo" : undefined}
            className="mt-2 flex items-center justify-center gap-1 border-t border-zinc-200/60 pt-2 text-[11px] font-medium text-zinc-500"
          >
            <Plus size={11} />
            New Issue
          </div>
        </div>

        {/* Column 3: Review */}
        <div
          data-demo-target="kanban-review-col"
          className={`flex flex-col justify-between rounded-xl border p-2.5 transition-colors ${
            state.dragPhase === "lifted"
              ? "border-[#DC2626]/45 bg-red-50/35"
              : "border-zinc-200/80 bg-zinc-100/55"
          }`}
        >
          <div>
            <div className="mb-2.5 flex items-center justify-between px-1">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
                <span className="text-[12px] font-semibold text-zinc-900 whitespace-nowrap">
                  Review
                </span>
                <span className="rounded-full bg-zinc-200/80 px-1.5 py-0.2 font-mono text-[10px] font-medium text-zinc-600">
                  {reviewCount}
                </span>
              </div>
              <div className="flex items-center gap-1 text-zinc-400">
                <Plus size={12} />
                <MoreHorizontal size={12} />
              </div>
            </div>

            <div className="space-y-2.5">
              {/* Existing Review Card */}
              <div className="rounded-xl border border-zinc-200/90 bg-white p-3 text-left shadow-2xs">
                <div className="flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1">
                    <span className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[9.5px] font-medium text-zinc-500 whitespace-nowrap shrink-0">
                      HQ-9
                    </span>
                    <span className="rounded px-1.5 py-0.5 text-[9.5px] font-medium bg-red-50 text-[#DC2626] border border-red-200/70 whitespace-nowrap shrink-0">
                      Frontend
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[9.5px] font-semibold bg-amber-50 text-amber-700 border border-amber-200/70 whitespace-nowrap shrink-0">
                    <Minus size={9} />
                    Med
                  </span>
                </div>
                <p className="mt-2 text-[12px] font-semibold text-zinc-900">
                  Channel unread sync &amp; mentions
                </p>
                <div className="mt-2.5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[10px] text-zinc-400">
                    <Calendar size={10} /> Nov 22
                  </span>
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-rose-100 text-[8.5px] font-bold text-rose-700">
                    SM
                  </span>
                </div>
              </div>

              {state.dragPhase === "review" && (
                <div className="hq-arrive">
                  <DraggableBugCard />
                </div>
              )}
            </div>
          </div>

          <div
            data-demo-target={compact ? "kanban-create-todo" : undefined}
            className="mt-2 flex items-center justify-center gap-1 border-t border-zinc-200/60 pt-2 text-[11px] font-medium text-zinc-500"
          >
            <Plus size={11} />
            New Issue
          </div>
        </div>

        {/* Column 4: Done (Exact Screenshot 4 stacked cards!) */}
        {!compact && (
          <div className="hidden lg:flex flex-col justify-between rounded-xl border border-zinc-200/80 bg-zinc-100/55 p-2.5">
            <div className="overflow-hidden">
              <div className="mb-2.5 flex items-center justify-between px-1">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-[12px] font-semibold text-zinc-900 whitespace-nowrap">
                    Done
                  </span>
                  <span className="rounded-full bg-zinc-200/80 px-1.5 py-0.2 font-mono text-[10px] font-medium text-zinc-600">
                    12
                  </span>
                </div>
                <div className="flex items-center gap-1 text-zinc-400">
                  <Plus size={12} />
                  <MoreHorizontal size={12} />
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="rounded-xl border border-zinc-200/90 bg-white p-3 text-left shadow-2xs">
                  <div className="flex items-center justify-between gap-1">
                    <div className="flex items-center gap-1">
                      <span className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[9.5px] font-medium text-zinc-500 whitespace-nowrap shrink-0">
                        HQ-4
                      </span>
                      <span className="rounded px-1.5 py-0.5 text-[9.5px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/70 whitespace-nowrap shrink-0">
                        Backend
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[9.5px] font-semibold bg-red-50 text-red-600 border border-red-200/60 whitespace-nowrap shrink-0">
                      <ArrowUp size={9} />
                      High
                    </span>
                  </div>
                  <p className="mt-1.5 text-[12px] font-semibold text-zinc-900">
                    Recurring meeting series engine
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-[10.5px] text-zinc-500">
                    Sync recurring RRULE schedules across timezones.
                  </p>
                  <div className="mt-2 flex items-center justify-between text-[10px] text-zinc-400">
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={10} /> Nov 18
                    </span>
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-rose-100 text-[8.5px] font-bold text-rose-700">
                      SM
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-zinc-200/90 bg-white p-3 text-left shadow-2xs">
                  <div className="flex items-center justify-between gap-1">
                    <div className="flex items-center gap-1">
                      <span className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[9.5px] font-medium text-zinc-500 whitespace-nowrap shrink-0">
                        HQ-7
                      </span>
                      <span className="rounded px-1.5 py-0.5 text-[9.5px] font-medium bg-purple-50 text-purple-700 border border-purple-200/70 whitespace-nowrap shrink-0">
                        Core
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[9.5px] font-semibold bg-red-50 text-red-600 border border-red-200/60 whitespace-nowrap shrink-0">
                      Urgent
                    </span>
                  </div>
                  <p className="mt-1.5 text-[12px] font-semibold text-zinc-900">
                    Cloud Drive large file uploads
                  </p>
                  <div className="mt-2 flex items-center justify-between text-[10px] text-zinc-400">
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={10} /> Nov 14
                    </span>
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-100 text-[8.5px] font-bold text-indigo-700">
                      SJ
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-2 flex items-center justify-center gap-1 border-t border-zinc-200/60 pt-2 text-[11px] font-medium text-zinc-500">
              <Plus size={11} />
              New Issue
            </div>
          </div>
        )}
      </div>

      <AnimatedCursor
        name="Alex"
        color="#DC2626"
        cursor={cursor}
        carryNode={
          state.dragPhase === "lifted" ? <DraggableBugCard isGhost /> : null
        }
      />
    </div>
  );
}
