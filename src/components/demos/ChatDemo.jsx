import {
  ArrowUpRight,
  AtSign,
  BarChart2,
  Check,
  CheckCircle2,
  CheckSquare,
  Compass,
  Flag,
  Hash,
  Info,
  Lock,
  Megaphone,
  MoreHorizontal,
  Paperclip,
  Pin,
  Plus,
  Search,
  SendHorizontal,
  Smile,
  Terminal,
  User,
  Users,
} from "lucide-react";
import AnimatedCursor from "./AnimatedCursor";
import { useDemoTimeline } from "./useDemoTimeline";
import { useSmoothTypewriter } from "./useSmoothTypewriter";

const COMMAND_TEXT = "/task #HQ OAuth2 PKCE token rotation @Soumadeep !medium";

const INITIAL_STATE = {
  inputFocused: false,
  typing: false,
  showSlashMenu: false,
  taskVisible: false,
  taskStatus: "todo", // 'todo' | 'in_progress'
  showToast: false,
  cursor: { x: 380, y: 240, visible: false },
};

const REDUCED_STATE = {
  inputFocused: false,
  typing: false,
  showSlashMenu: false,
  taskVisible: true,
  taskStatus: "in_progress",
  showToast: true,
};

const STEPS = [
  // 1. Cursor glides smoothly to the composer input box
  { at: 300, cursor: { x: 380, y: 240, visible: true } },
  {
    at: 900,
    cursor: { target: "chat-composer-bar", anchorX: 0.28, anchorY: 0.5 },
  },
  // 2. Click input & start smooth character-by-character typing (~23ms/char = ~1.25s total)
  {
    at: 1550,
    cursor: {
      target: "chat-composer-bar",
      anchorX: 0.28,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { inputFocused: true, typing: true, showSlashMenu: true },
  },
  // 3. Glide to Send button once typing finishes and submit -> Task Card arrives inline!
  {
    at: 3250,
    cursor: { target: "chat-send-btn", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 3950,
    cursor: {
      target: "chat-send-btn",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: {
      inputFocused: false,
      typing: false,
      showSlashMenu: false,
      taskVisible: true,
    },
  },
  // 4. Glide up to the newly created Task Card's "To Do" status pill & click -> Toast!
  {
    at: 5150,
    cursor: { target: "chat-task-status-pill", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 5950,
    cursor: {
      target: "chat-task-status-pill",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { taskStatus: "in_progress", showToast: true },
  },
  {
    at: 8400,
    cursor: { x: 460, y: 310, visible: false },
  },
];

export default function ChatDemo({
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

  const typed = useSmoothTypewriter(COMMAND_TEXT, {
    typing: state.typing && !paused,
    done: false,
    initialChars: 0,
    charMs: 22,
  });

  return (
    <div
      ref={containerRef}
      data-resetting={resetting ? "true" : "false"}
      className={`hq-demo-scene relative flex bg-white ${
        compact ? "h-[372px]" : "h-full"
      } ${paused ? "hq-demo-paused" : ""}`}
    >
      {/* Top-Right Soft-Green Toast Notification */}
      {state.showToast && (
        <div className="hq-arrive absolute top-2.5 right-3.5 z-40 flex w-[260px] items-center gap-2.5 rounded-xl border border-emerald-200 bg-[#ECFDF5] px-3.5 py-2.5 text-left text-[12px] font-medium text-emerald-900 shadow-md">
          <CheckCircle2 size={15} className="shrink-0 text-emerald-600" />
          <span>Task marked as In Progress</span>
        </div>
      )}

      {/* Left Inner Channel List Column */}
      {!compact && (
        <div className="hidden lg:flex w-[232px] shrink-0 flex-col border-r border-zinc-200/80 bg-white text-left">
          <div className="flex h-12 items-center gap-1.5 border-b border-zinc-200/70 px-2.5">
            <div className="flex flex-1 items-center gap-1.5 rounded-xl bg-[#F4F4F5] px-2.5 py-1.5 text-[11px] text-zinc-400">
              <Search size={12} />
              <span className="truncate">Filter channels...</span>
            </div>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-500">
              <Compass size={12} />
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-500">
              <Plus size={12} />
            </span>
          </div>

          <div className="p-2.5">
            <div className="mb-2 flex items-center justify-between px-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                Channels
              </span>
              <span className="rounded-full bg-zinc-100 px-1.5 py-0.2 font-mono text-[9.5px] font-semibold text-zinc-500">
                3
              </span>
            </div>

            <div className="space-y-1">
              <div className="relative rounded-xl bg-[#F4F4F5] p-2.5">
                <span className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-r-full bg-[#DC2626]" />
                <div className="flex items-center gap-2.5 pl-1">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-zinc-700 shadow-2xs">
                    <Hash size={13} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="truncate text-[12px] font-bold text-zinc-950">
                        Announcement
                      </span>
                      <span className="font-mono text-[9.5px] text-zinc-400">
                        {state.taskVisible ? "11:23 AM" : "09:37 AM"}
                      </span>
                    </div>
                    {state.taskVisible ? (
                      <p className="mt-0.5 flex items-center gap-1 truncate text-[10.5px] text-zinc-600">
                        <span className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] bg-emerald-500 text-white">
                          <Check size={9} strokeWidth={3} />
                        </span>
                        <span className="truncate">Task: OAuth2 PKCE token...</span>
                      </p>
                    ) : (
                      <p className="mt-0.5 truncate text-[10.5px] text-zinc-500">
                        Poll: &ldquo;Ship v2.4 release...&rdquo;
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="rounded-xl p-2.5 hover:bg-zinc-50">
                <div className="flex items-center gap-2.5 pl-1">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F4F4F5] text-zinc-500">
                    <Hash size={13} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="truncate text-[12px] font-medium text-zinc-800">
                        discussion
                      </span>
                      <span className="font-mono text-[9.5px] text-zinc-400">
                        11:15 AM
                      </span>
                    </div>
                    <p className="mt-0.5 flex items-center gap-1 truncate text-[10.5px] text-zinc-500">
                      <span className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] bg-emerald-500 text-white">
                        <Check size={9} strokeWidth={3} />
                      </span>
                      <span className="truncate">Task: API rate limiter</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl p-2.5 hover:bg-zinc-50">
                <div className="flex items-center gap-2.5 pl-1">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F4F4F5] text-zinc-500">
                    <Lock size={12.5} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="truncate text-[12px] font-medium text-zinc-800">
                        developers(private)
                      </span>
                      <span className="font-mono text-[9.5px] text-zinc-400">
                        09:57 AM
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-[10.5px] text-zinc-500">
                      Started a video call
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Right Main Chat Stream */}
      <div className="flex min-w-0 flex-1 flex-col bg-white">
        {/* Channel Header */}
        <div className="flex h-12 shrink-0 items-center justify-between border-b border-zinc-200/70 px-4">
          <div className="flex items-center gap-2 min-w-0">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F4F4F5] text-zinc-700">
              <Hash size={13.5} />
            </span>
            <span className="truncate text-[13px] font-bold text-zinc-950">
              Announcement
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[10px] font-medium text-zinc-600">
              <Megaphone size={10} />
              Announcements
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] text-zinc-600">
              <Users size={10} />6
            </span>
            <span className="hidden xl:inline truncate text-[11px] text-zinc-400">
              · organization announcement
            </span>
          </div>

          <div className="flex items-center gap-2.5 text-zinc-400">
            <Pin size={13.5} />
            <Info size={13.5} />
            <MoreHorizontal size={14} />
          </div>
        </div>

        {/* Message Feed */}
        <div className="flex flex-1 flex-col overflow-hidden px-4 py-2.5">
          {!compact && (
            <div className="flex flex-col items-center mb-2">
              <span className="text-[10px] text-zinc-400">
                Load earlier messages
              </span>
              <span className="mt-1 rounded-full bg-[#F4F4F5] px-2.5 py-0.5 text-[9.5px] font-medium text-zinc-500">
                Nov 25
              </span>
            </div>
          )}

          {/* Context before /task command is typed */}
          {compact ? (
            <div className="flex items-start gap-2.5 rounded-xl border border-zinc-100 bg-zinc-50/70 px-3 py-2 text-left">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-[9px] font-bold text-white">
                AK
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11.5px] font-semibold text-zinc-900">
                    Alex Kumar
                  </span>
                  <span className="font-mono text-[9.5px] text-zinc-400">
                    11:20 AM
                  </span>
                </div>
                <p className="truncate text-[11px] text-zinc-600">
                  Let&apos;s track OAuth2 PKCE rotation on the #HQ sprint board.
                </p>
              </div>
            </div>
          ) : (
            <div className="ml-auto w-full max-w-[310px] rounded-2xl border border-zinc-200/90 bg-white p-3 text-left shadow-2xs">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#F4F4F5] text-zinc-700">
                  <BarChart2 size={12.5} />
                </span>
                <div>
                  <span className="block text-[9px] font-bold uppercase tracking-wider text-zinc-400 leading-none">
                    Poll
                  </span>
                  <p className="mt-0.5 text-[12px] font-bold text-zinc-950 leading-tight">
                    Ship v2.4 release this Thursday?
                  </p>
                </div>
              </div>

              <div className="mt-2 space-y-1">
                <div className="relative flex w-full items-center justify-between overflow-hidden rounded-lg border border-zinc-200/90 bg-white px-2.5 py-1 text-[11px] text-zinc-800">
                  <span
                    className="absolute inset-y-0 left-0 bg-emerald-500/12"
                    style={{ width: "80%" }}
                  />
                  <span className="relative z-10 inline-flex items-center gap-1.5 font-medium">
                    <CheckCircle2 size={12} className="text-emerald-600" />
                    <span>Yes, ready</span>
                  </span>
                  <span className="relative z-10 font-mono text-[9.5px] text-zinc-400">
                    80% (4)
                  </span>
                </div>

                <div className="relative flex w-full items-center justify-between overflow-hidden rounded-lg border border-zinc-200/90 bg-white px-2.5 py-1 text-[11px] text-zinc-700">
                  <span
                    className="absolute inset-y-0 left-0 bg-zinc-100"
                    style={{ width: "20%" }}
                  />
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-full border border-zinc-300" />
                    <span>Monday window</span>
                  </span>
                  <span className="relative z-10 font-mono text-[9.5px] text-zinc-400">
                    20% (1)
                  </span>
                </div>
              </div>

              <div className="mt-2 flex items-center justify-between text-[9.5px] text-zinc-400">
                <div className="flex items-center gap-2">
                  <span className="font-mono">5 votes</span>
                  <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.2 font-semibold text-zinc-700">
                    Close poll
                  </span>
                </div>
                <span className="font-mono">09:37 AM ✓✓</span>
              </div>
            </div>
          )}

          {/* Newly Created ChatTaskCard — ONLY appears AFTER the /task command is typed & submitted! */}
          {state.taskVisible && (
            <div className="hq-arrive mt-auto pt-2">
              {!compact && (
                <div className="mb-2 flex justify-center">
                  <span className="rounded-full bg-[#F4F4F5] px-2.5 py-0.5 text-[9.5px] font-medium text-zinc-500">
                    Today
                  </span>
                </div>
              )}

              <div className="ml-auto w-full max-w-[310px] rounded-2xl border border-zinc-200/90 bg-white p-3.5 text-left shadow-2xs">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600">
                      <CheckSquare size={13.5} />
                    </span>
                    <div>
                      <p className="font-mono text-[10.5px] font-semibold text-zinc-800 leading-none">
                        #HQ · Hq Connect
                      </p>
                      <p className="mt-1 text-[9.5px] text-zinc-400 leading-none">
                        Task
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    data-demo-target="chat-task-status-pill"
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold transition-colors ${
                      state.taskStatus === "in_progress"
                        ? "border-amber-200 bg-amber-50 text-amber-700"
                        : "border-zinc-200 bg-zinc-50 text-zinc-700"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        state.taskStatus === "in_progress"
                          ? "bg-amber-500"
                          : "bg-zinc-400"
                      }`}
                    />
                    {state.taskStatus === "in_progress"
                      ? "In Progress"
                      : "To Do"}
                  </button>
                </div>

                <p className="mt-2.5 text-[12.5px] font-bold text-zinc-950">
                  OAuth2 PKCE token rotation
                </p>

                <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[10px] text-zinc-600">
                  <span className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-medium">
                    <User size={10} className="text-zinc-400" />
                    Soumadeep Shee
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-medium">
                    <Flag size={10} className="text-zinc-400" />
                    Medium
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-xl bg-[#18181B] px-3 py-1.5 text-[10.5px] font-semibold text-white">
                    Open board
                    <ArrowUpRight size={11.5} />
                  </span>
                  <span className="font-mono text-[9.5px] text-zinc-400">
                    11:23 AM ✓✓
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Slash Command Hint Bar While Typing */}
        {state.showSlashMenu && (
          <div className="hq-arrive mx-4 mb-1.5 flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-left text-[10.5px]">
            <div className="flex items-center gap-2 min-w-0">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#18181B] text-white">
                <Terminal size={10.5} />
              </span>
              <span className="font-semibold text-zinc-900">/task</span>
              <span className="truncate text-zinc-500">
                Create inline task in #HQ · Hq Connect
              </span>
            </div>
            <span className="shrink-0 rounded border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[9.5px] text-zinc-500">
              ↵ Enter
            </span>
          </div>
        )}

        {/* Bottom Composer */}
        <div className="px-4 pb-2.5 pt-1 text-left">
          <div
            data-demo-target="chat-composer-bar"
            className={`flex items-center gap-2.5 rounded-2xl border bg-white px-3 py-2 shadow-2xs transition-colors ${
              state.inputFocused ? "border-zinc-400" : "border-zinc-200"
            }`}
          >
            <Paperclip size={14} className="shrink-0 text-zinc-400" />
            <div className="min-w-0 flex-1 truncate text-[11.5px]">
              {typed ? (
                <span className="font-mono text-[11px] text-zinc-900">
                  <span className="font-semibold text-[#DC2626]">
                    {typed.slice(0, 5)}
                  </span>
                  {typed.slice(5)}
                  <span className="hq-input-caret" />
                </span>
              ) : (
                <span className="text-zinc-400">
                  Write a message... (Type / for commands, @ to mention)
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 text-zinc-400 shrink-0">
              <Terminal size={13} />
              <AtSign size={13} />
              <Smile size={13} />
              <button
                type="button"
                data-demo-target="chat-send-btn"
                className={`flex h-6.5 w-6.5 items-center justify-center rounded-lg transition-colors ${
                  typed
                    ? "bg-[#18181B] text-white"
                    : "bg-zinc-100 text-zinc-400"
                }`}
              >
                <SendHorizontal size={12} />
              </button>
            </div>
          </div>
          {!compact && (
            <p className="mt-1 px-1 text-[9.5px] text-zinc-400">
              Enter to send · Shift+Enter for new line · / for commands · @ to mention
            </p>
          )}
        </div>
      </div>

      <AnimatedCursor name="Riya" color="#0284C7" cursor={cursor} />
    </div>
  );
}
