import {
  CircleDot,
  Copy,
  MessageSquare,
  Mic,
  MicOff,
  MonitorUp,
  PhoneOff,
  Radio,
  Users,
  Video,
} from "lucide-react";
import AnimatedCursor from "./AnimatedCursor";
import { useDemoTimeline } from "./useDemoTimeline";

const INITIAL_STATE = {
  sharing: false,
  recording: false,
  chatToast: false,
  cursor: { x: 180, y: 210, visible: false },
};

const REDUCED_STATE = {
  sharing: true,
  recording: true,
  chatToast: true,
};

const STEPS = [
  { at: 350, cursor: { x: 200, y: 220, visible: true } },
  {
    at: 1050,
    cursor: { target: "meet-share-btn", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 1800,
    cursor: {
      target: "meet-share-btn",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { sharing: true },
  },
  {
    at: 3000,
    cursor: { target: "meet-record-btn", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 3750,
    cursor: {
      target: "meet-record-btn",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { recording: true },
  },
  {
    at: 5100,
    cursor: { target: "meet-chat-btn", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 5850,
    cursor: {
      target: "meet-chat-btn",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { chatToast: true },
  },
  {
    at: 8200,
    cursor: { x: 360, y: 310, visible: false },
  },
];

export default function MeetsDemo({ active = true, compact = false, onCycleComplete }) {
  const { containerRef, cursor, state, resetting, paused } = useDemoTimeline({
    steps: STEPS,
    initialState: INITIAL_STATE,
    reducedMotionState: REDUCED_STATE,
    loopMs: 9200,
    active,
    onCycleComplete,
  });

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-resetting={resetting ? "true" : "false"}
      className={`hq-demo-scene relative flex flex-col bg-white text-zinc-900 ${
        compact ? "h-[372px]" : "h-full"
      } ${paused ? "hq-demo-paused" : ""}`}
    >
      {/* Top Room Header (Light Mode) */}
      <div className="flex h-11 shrink-0 items-center justify-between border-b border-zinc-200/80 px-4">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 border border-emerald-200">
            <Radio size={10} className="animate-pulse" />
            Live
          </span>
          <span className="truncate text-[12.5px] font-semibold text-zinc-950">
            Architecture Sync
          </span>
          {state.recording && (
            <span className="hq-pop inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-red-600 border border-red-200">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
              REC 00:14
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {state.sharing && (
            <span className="hq-pop hidden sm:inline-flex items-center gap-1 rounded-md bg-sky-50 px-2 py-0.5 text-[10px] font-medium text-sky-700 border border-sky-200">
              <MonitorUp size={10} />
              Sharing screen
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-md bg-zinc-50 px-2 py-0.5 font-mono text-[10px] text-zinc-600 border border-zinc-200">
            HQ-814
            <Copy size={9.5} />
          </span>
        </div>
      </div>

      {/* 2x2 Video Stage on Crisp Light Surface */}
      <div className="relative grid flex-1 grid-cols-2 gap-3 bg-zinc-50/50 p-3.5">
        {/* Tile 1: Active Speaker */}
        <div className="relative overflow-hidden rounded-xl border-2 border-emerald-500/70 bg-zinc-100 shadow-2xs">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2.2&w=240&h=180&q=75"
            alt="Elena Rostova"
            width={240}
            height={180}
            decoding="async"
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/60 to-transparent" />
          <span className="absolute top-2.5 left-2.5 rounded-md bg-white/90 px-2 py-0.5 text-[9.5px] font-semibold text-zinc-900 backdrop-blur-xs shadow-2xs">
            Host · Taking notes
          </span>
          <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between">
            <span className="rounded-md bg-black/55 px-2 py-0.5 text-[10.5px] font-medium text-white backdrop-blur-xs">
              Elena Rostova
            </span>
            <span className="flex h-5 items-end gap-0.5 rounded-md bg-emerald-500/90 px-1.5 py-1">
              <span className="h-1.5 w-0.5 rounded-full bg-white animate-pulse" />
              <span className="h-3 w-0.5 rounded-full bg-white" />
              <span className="h-2 w-0.5 rounded-full bg-white animate-pulse" />
            </span>
          </div>
        </div>

        {/* Tile 2: Screen Share or Participant Card */}
        <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xs">
          {state.sharing ? (
            <div className="hq-arrive flex h-full w-full flex-col justify-between bg-white p-3 text-left">
              <div className="flex items-center justify-between">
                <span className="rounded bg-sky-50 px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-sky-700 border border-sky-200">
                  SCREEN SHARE · PR #418
                </span>
                <span className="font-mono text-[9.5px] text-zinc-400">60 FPS</span>
              </div>
              <div className="space-y-1 rounded-lg border border-zinc-200 bg-zinc-50 p-2.5 font-mono text-[10px]">
                <div className="text-zinc-500">const rotateToken = async () =&gt; &#123;</div>
                <div className="text-emerald-700 font-medium pl-2">+ await session.revokePrevious();</div>
                <div className="text-sky-700 font-medium pl-2">+ return signJwt(nextKid);</div>
                <div className="text-zinc-500">&#125;;</div>
              </div>
              <span className="text-[10.5px] font-medium text-zinc-500">
                David Park&apos;s screen
              </span>
            </div>
          ) : (
            <>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-100 text-[13px] font-bold text-zinc-700 border border-zinc-200">
                MR
              </span>
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between">
                <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-[10.5px] font-medium text-zinc-700">
                  Marcus Reid
                </span>
                <MicOff size={12} className="text-zinc-400" />
              </div>
            </>
          )}
        </div>

        {/* Tile 3: Teammate Video */}
        <div className="relative overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 shadow-2xs">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2.2&w=240&h=180&q=75"
            alt="David Park"
            width={240}
            height={180}
            decoding="async"
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between">
            <span className="rounded-md bg-black/55 px-2 py-0.5 text-[10.5px] font-medium text-white backdrop-blur-xs">
              David Park
            </span>
            <Mic size={12} className="text-emerald-400" />
          </div>
        </div>

        {/* Tile 4: You + In-Call Chat Popover */}
        <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xs">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-50 text-[12px] font-bold text-[#E84C24] border border-orange-200">
            You
          </span>
          <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between">
            <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-[10.5px] font-medium text-zinc-700">
              You
            </span>
            <Mic size={12} className="text-zinc-500" />
          </div>

          {state.chatToast && (
            <div className="hq-arrive absolute inset-x-2.5 top-2.5 rounded-xl border border-zinc-200 bg-white/95 p-2.5 text-left shadow-md backdrop-blur-xs">
              <div className="flex items-center justify-between text-[9.5px] text-zinc-400">
                <span className="font-semibold text-zinc-900">Room Chat</span>
                <span>Just now</span>
              </div>
              <p className="mt-0.5 text-[11px] text-zinc-700">
                Elena: LGTM, ready to deploy!
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Floating Light Control Dock (Matches Edworking screenshot & Light Mode chrome) */}
      <div className="flex shrink-0 items-center justify-center border-t border-zinc-100 bg-white py-2.5">
        <div className="flex items-center gap-1.5 rounded-2xl border border-zinc-200/90 bg-white px-3 py-1.5 shadow-[0_6px_20px_rgba(16,24,40,0.06)]">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 text-zinc-700">
            <Mic size={14} />
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 text-zinc-700">
            <Video size={14} />
          </span>

          <span
            data-demo-target="meet-share-btn"
            className={`flex h-8 w-8 items-center justify-center rounded-xl border transition-colors ${
              state.sharing
                ? "border-sky-200 bg-sky-50 text-sky-600"
                : "border-zinc-200/80 bg-zinc-50 text-zinc-700"
            }`}
          >
            <MonitorUp size={14} />
          </span>

          <span
            data-demo-target="meet-record-btn"
            className={`flex h-8 w-8 items-center justify-center rounded-xl border transition-colors ${
              state.recording
                ? "border-red-200 bg-red-50 text-red-600"
                : "border-zinc-200/80 bg-zinc-50 text-zinc-700"
            }`}
          >
            <CircleDot size={14} />
          </span>

          <span className="mx-0.5 h-4 w-px bg-zinc-200" />

          <span className="relative flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 text-zinc-700">
            <Users size={14} />
            <span className="absolute -top-1 -right-1 rounded-full bg-zinc-900 px-1 font-mono text-[8.5px] font-semibold text-white">
              4
            </span>
          </span>

          <span
            data-demo-target="meet-chat-btn"
            className={`relative flex h-8 w-8 items-center justify-center rounded-xl border transition-colors ${
              state.chatToast
                ? "border-orange-200 bg-orange-50 text-[#E84C24]"
                : "border-zinc-200/80 bg-zinc-50 text-zinc-700"
            }`}
          >
            <MessageSquare size={14} />
            <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-[#E84C24]" />
          </span>

          <span className="mx-0.5 h-4 w-px bg-zinc-200" />

          <span className="flex h-8 items-center gap-1 rounded-xl bg-rose-50 border border-rose-200 px-2.5 text-[11px] font-semibold text-rose-600">
            <PhoneOff size={13} />
          </span>
        </div>
      </div>

      <AnimatedCursor name="David" color="#2563EB" cursor={cursor} />
    </div>
  );
}
