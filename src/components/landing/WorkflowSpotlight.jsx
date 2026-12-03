import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  BarChart2,
  Bell,
  Calendar,
  Check,
  CheckCircle2,
  CheckSquare,
  CornerDownLeft,
  FileText,
  Folder,
  Globe,
  Home,
  LayoutGrid,
  Lightbulb,
  Lock,
  MessageCircle,
  MessageSquare,
  Palette,
  Plus,
  Rocket,
  Search,
  Send,
  Sparkles,
  Upload,
  UserCheck,
  Video,
} from "lucide-react";
import { useSmoothTypewriter } from "../demos/useSmoothTypewriter";

const CHAPTER_DURATION_MS = 7200;

/* ─────────────────────────────────────────────────────────────────────────
   1. KEYBOARD-DRIVEN ⌘K UNIFIED SEARCH ANIMATION
   ───────────────────────────────────────────────────────────────────────── */
const SEARCH_RESULTS = [
  {
    type: "Task",
    badgeBg: "bg-orange-50 text-[#DC2626] border-orange-200/70",
    title: "HQ-14 · Ship enterprise SSO login flow",
    meta: "Platform Sprint · In Review",
    Icon: CheckSquare,
  },
  {
    type: "Doc",
    badgeBg: "bg-purple-50 text-purple-700 border-purple-200/70",
    title: "Q4 Product Launch Plan & Milestones",
    meta: "Product Wiki · Updated 2h ago",
    Icon: FileText,
  },
  {
    type: "Chat",
    badgeBg: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
    title: '#Announcement · "Tagged v2.4 release build"',
    meta: "Soumadeep Shee · 11:23 AM",
    Icon: MessageSquare,
  },
  {
    type: "Meet",
    badgeBg: "bg-sky-50 text-sky-700 border-sky-200/70",
    title: "Design Review · Recorded Session @ 04:18",
    meta: "Meeting Recording · 4 participants",
    Icon: Video,
  },
];

function CommandPaletteStage({ active }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    const timers = [
      setTimeout(() => setStep(1), 550),
      setTimeout(() => setStep(2), 1950),
      setTimeout(() => setStep(3), 2850),
      setTimeout(() => setStep(4), 3750),
      setTimeout(() => setStep(5), 4850),
    ];
    return () => timers.forEach(clearTimeout);
  }, [active]);

  const query = useSmoothTypewriter("q4 release", {
    typing: step >= 1 && active,
    done: step >= 2,
    initialChars: 0,
    charMs: 75,
  });

  const selectedIdx = step === 2 ? 0 : step === 3 ? 1 : step >= 4 ? 0 : 0;

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[radial-gradient(#e4e4e7_1px,transparent_1px)] [background-size:20px_20px] p-5 sm:p-7">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white/95 px-3 py-1.5 shadow-2xs backdrop-blur-xs">
          <span className="text-[11px] font-medium text-zinc-500 mr-1">
            Shortcut
          </span>
          <kbd
            className={`inline-flex h-6 min-w-6 items-center justify-center rounded-md border px-1.5 font-mono text-[11px] font-bold transition-all duration-150 ${
              step === 0
                ? "translate-y-[1.5px] border-zinc-900 bg-zinc-900 text-white shadow-none"
                : "border-zinc-300 bg-zinc-50 text-zinc-800 shadow-[0_2px_0_#d4d4d8]"
            }`}
          >
            ⌘
          </kbd>
          <kbd
            className={`inline-flex h-6 min-w-6 items-center justify-center rounded-md border px-1.5 font-mono text-[11px] font-bold transition-all duration-150 ${
              step === 0
                ? "translate-y-[1.5px] border-zinc-900 bg-zinc-900 text-white shadow-none"
                : "border-zinc-300 bg-zinc-50 text-zinc-800 shadow-[0_2px_0_#d4d4d8]"
            }`}
          >
            K
          </kbd>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white/95 px-3 py-1.5 text-[11px] text-zinc-500 shadow-2xs">
          <span>↑↓ Navigate</span>
          <span className="text-zinc-300">·</span>
          <span
            className={`inline-flex items-center gap-1 rounded px-1.5 py-0.2 font-mono text-[10px] font-semibold transition-colors ${
              step === 5
                ? "bg-[#DC2626] text-white"
                : "bg-zinc-100 text-zinc-700"
            }`}
          >
            <CornerDownLeft size={10} /> Open
          </span>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto my-auto w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200/95 bg-white shadow-[0_24px_60px_-15px_rgba(0,0,0,0.14)]"
      >
        <div className="flex items-center justify-between border-b border-zinc-100 px-4 py-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Search size={15} className="shrink-0 text-[#DC2626]" />
            <span className="text-[13.5px] font-medium text-zinc-950">
              {query || (
                <span className="text-zinc-400">
                  Search across tasks, docs, chats, and meets...
                </span>
              )}
              {step >= 1 && step < 5 && <span className="hq-input-caret" />}
            </span>
          </div>
          <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-500">
            All modules
          </span>
        </div>

        <div className="p-2 space-y-1">
          {SEARCH_RESULTS.map((item, idx) => {
            const Icon = item.Icon;
            const isSelected = idx === selectedIdx && step >= 2;
            const visible = step >= 1;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 6 }}
                animate={{
                  opacity: visible ? 1 : 0.35,
                  y: visible ? 0 : 4,
                }}
                transition={{ duration: 0.25, delay: idx * 0.06 }}
                className={`relative flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors ${
                  isSelected ? "bg-[#F4F4F5]" : "bg-white"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="cmdPaletteHighlight"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#DC2626]"
                  />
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

                <span
                  className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-[9.5px] font-semibold ${item.badgeBg}`}
                >
                  {item.type}
                </span>
              </motion.div>
            );
          })}
        </div>

        {step >= 5 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-zinc-200/80 bg-[#ECFDF5]/70 px-4 py-2.5 flex items-center justify-between text-left"
          >
            <div className="flex items-center gap-2 text-[11.5px] font-semibold text-emerald-900">
              <CheckCircle2 size={14} className="text-emerald-600" />
              <span>Opened HQ-14 in Platform Sprint Board</span>
            </div>
            <span className="font-mono text-[10px] font-semibold text-emerald-700">
              Instant
            </span>
          </motion.div>
        )}
      </motion.div>

      <div className="text-center font-mono text-[10.5px] text-zinc-400">
        Unified search across messages, boards, docs, files, and meeting notes
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   2. FULL-TOKEN WORKSPACE THEME & LOGO STUDIO (Matches BrandingSettingsPage.jsx)
      Every surface, rail, card, text, border & accent color + logo morphs live!
   ───────────────────────────────────────────────────────────────────────── */
const FULL_CUSTOM_THEMES = [
  {
    id: "solstice",
    company: "Solstice Studio",
    logoFile: "solstice-mark.svg",
    modeLabel: "Warm Editorial",
    tokens: {
      canvas: "#FFFBF5",
      panel: "#F6EDE0",
      card: "#FFFFFF",
      rail: "#241610",
      railText: "#FDE8D7",
      primary: "#C2410C",
      marker: "#EA580C",
      ink: "#291D18",
      mutedInk: "#7C685E",
      border: "#E6D7C8",
    },
  },
  {
    id: "vanguard",
    company: "Vanguard Cloud",
    logoFile: "vanguard-hex.svg",
    modeLabel: "Midnight Cobalt",
    tokens: {
      canvas: "#0B1220",
      panel: "#111A2E",
      card: "#17233B",
      rail: "#1E1B4B",
      railText: "#E0E7FF",
      primary: "#6366F1",
      marker: "#38BDF8",
      ink: "#F8FAFC",
      mutedInk: "#94A3B8",
      border: "#263552",
    },
  },
  {
    id: "evergreen",
    company: "Evergreen Bio",
    logoFile: "evergreen-leaf.svg",
    modeLabel: "Botanical Sage",
    tokens: {
      canvas: "#F1F8F4",
      panel: "#E4F1EA",
      card: "#FFFFFF",
      rail: "#063729",
      railText: "#D1FAE5",
      primary: "#059669",
      marker: "#10B981",
      ink: "#063729",
      mutedInk: "#4B7364",
      border: "#C8E2D4",
    },
  },
];

const TOKEN_FIELDS = [
  { key: "canvas", label: "Canvas BG" },
  { key: "rail", label: "Sidebar Rail" },
  { key: "panel", label: "Side Panel" },
  { key: "card", label: "Card Surface" },
  { key: "primary", label: "Buttons" },
  { key: "marker", label: "Active Accent" },
];

function CustomTenantLogo({ id, color = "#FFFFFF" }) {
  if (id === "vanguard") {
    return (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
        <polygon
          points="12,2.5 20.5,7.5 20.5,16.5 12,21.5 3.5,16.5 3.5,7.5"
          stroke={color}
          strokeWidth="2.2"
        />
        <circle cx="12" cy="12" r="3" fill="#38BDF8" />
      </svg>
    );
  }
  if (id === "evergreen") {
    return (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
        <path
          d="M19 5C11.5 5 6 10.5 6 18C13.5 18 19 12.5 19 5Z"
          stroke={color}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M6 18L13 11" stroke="#34D399" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
      <circle cx="12" cy="12" r="5" stroke={color} strokeWidth="2.2" />
      <path
        d="M12 2.5V5M12 19V21.5M2.5 12H5M19 12H21.5"
        stroke="#FB923C"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* Fixed design-size canvas of the real Overview screen; scaled to fit the card. */
const MINI_W = 940;
const MINI_H = 530;

function MiniOverviewScreen({ tokens, company, logoId, highlight }) {
  const ring = (key) =>
    highlight === key
      ? { boxShadow: `inset 0 0 0 2px ${tokens.marker}` }
      : undefined;
  const t = "transition-colors duration-500";

  const railItems = [
    { label: "Tasks", Icon: CheckSquare },
    { label: "Docs", Icon: FileText },
    { label: "Files", Icon: Folder },
    { label: "Meets", Icon: Video },
    { label: "Calendar", Icon: Calendar },
    { label: "Ask AI", Icon: Sparkles },
    { label: "Chats", Icon: MessageSquare },
  ];

  return (
    <div
      className={`flex ${t}`}
      style={{
        width: MINI_W,
        height: MINI_H,
        backgroundColor: tokens.canvas,
        color: tokens.ink,
        fontSize: 12,
      }}
    >
      {/* Primary rail */}
      <div
        className={`flex shrink-0 flex-col items-center gap-1 py-3 ${t}`}
        style={{ width: 52, backgroundColor: tokens.rail, ...ring("rail") }}
      >
        <div className="mb-2 flex h-8 w-8 items-center justify-center">
          <CustomTenantLogo id={logoId} color={tokens.railText} />
        </div>
        <div
          className="relative flex w-11 flex-col items-center gap-0.5 rounded-lg bg-white/10 py-1.5"
          style={{ color: tokens.railText }}
        >
          <span
            className={`absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full ${t}`}
            style={{ backgroundColor: tokens.marker }}
          />
          <Home size={15} />
          <span style={{ fontSize: 9, fontWeight: 600 }}>Home</span>
        </div>
        {railItems.map(({ label, Icon }) => (
          <div
            key={label}
            className="flex w-11 flex-col items-center gap-0.5 py-1.5 opacity-55"
            style={{ color: tokens.railText }}
          >
            <Icon size={15} />
            <span style={{ fontSize: 9 }}>{label}</span>
          </div>
        ))}
      </div>

      {/* Secondary sidebar */}
      <div
        className={`flex shrink-0 flex-col ${t}`}
        style={{
          width: 176,
          backgroundColor: tokens.panel,
          borderRight: `1px solid ${tokens.border}`,
          ...ring("panel"),
        }}
      >
        <div
          className="flex items-center justify-between px-3.5"
          style={{ height: 44, borderBottom: `1px solid ${tokens.border}` }}
        >
          <span className="truncate font-bold" style={{ fontSize: 13 }}>
            {company}
          </span>
          <span
            className={`rounded-full px-2 py-0.5 font-semibold ${t}`}
            style={{
              fontSize: 9.5,
              backgroundColor: tokens.card,
              border: `1px solid ${tokens.border}`,
            }}
          >
            Owner
          </span>
        </div>

        <div className="p-3">
          <p
            className="px-2 pb-1.5 font-bold uppercase"
            style={{ fontSize: 9, letterSpacing: "0.08em", color: tokens.mutedInk }}
          >
            Workspace
          </p>
          <div
            className={`relative flex items-center gap-2 rounded-lg px-2.5 py-2 font-semibold ${t}`}
            style={{
              backgroundColor: tokens.card,
              border: `1px solid ${tokens.border}`,
            }}
          >
            <span
              className={`absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full ${t}`}
              style={{ backgroundColor: tokens.marker }}
            />
            <LayoutGrid size={13} />
            Overview
          </div>
          {[
            { label: "My Tasks", Icon: UserCheck },
            { label: "Meets & Schedule", Icon: Video },
            { label: "Knowledge Docs", Icon: FileText },
            { label: "Direct Messages", Icon: MessageCircle },
          ].map(({ label, Icon }) => (
            <div
              key={label}
              className="flex items-center gap-2 px-2.5 py-1.5"
              style={{ color: tokens.mutedInk }}
            >
              <Icon size={13} />
              {label}
            </div>
          ))}

          <p
            className="mt-4 px-2 pb-1.5 font-bold uppercase"
            style={{ fontSize: 9, letterSpacing: "0.08em", color: tokens.mutedInk }}
          >
            Your Spaces
          </p>
          {[
            { code: "P", name: "Platform Core" },
            { code: "H", name: company.split(" ")[0] },
          ].map((s) => (
            <div key={s.name} className="flex items-center gap-2 px-2.5 py-1.5">
              <span
                className={`flex h-4.5 w-4.5 items-center justify-center rounded font-bold text-white ${t}`}
                style={{ fontSize: 9, backgroundColor: tokens.primary }}
              >
                {s.code}
              </span>
              <span className="truncate">{s.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main column */}
      <div
        className={`flex min-w-0 flex-1 flex-col ${t}`}
        style={ring("canvas")}
      >
        {/* Top header */}
        <div
          className={`flex items-center justify-between gap-3 px-4 ${t}`}
          style={{ height: 44, borderBottom: `1px solid ${tokens.border}` }}
        >
          <div className="flex items-center gap-1.5" style={{ fontSize: 11 }}>
            <span style={{ color: tokens.mutedInk }}>{company}</span>
            <span style={{ color: tokens.mutedInk }}>/</span>
            <span className="font-bold">Overview</span>
          </div>
          <div
            className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 ${t}`}
            style={{
              width: 230,
              fontSize: 10.5,
              color: tokens.mutedInk,
              backgroundColor: tokens.card,
              border: `1px solid ${tokens.border}`,
            }}
          >
            <span className="flex items-center gap-1.5">
              <Search size={11} />
              Jump to pages, boards, docs...
            </span>
            <span className="font-mono" style={{ fontSize: 9 }}>⌘K</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span
              className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-semibold ${t}`}
              style={{
                fontSize: 10.5,
                backgroundColor: tokens.card,
                border: `1px solid ${tokens.border}`,
              }}
            >
              <Plus size={11} />
              New Meet
            </span>
            <Bell size={14} style={{ color: tokens.mutedInk }} />
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full font-bold text-white ${t}`}
              style={{ fontSize: 9, backgroundColor: tokens.primary }}
            >
              SD
            </span>
          </div>
        </div>

        {/* Overview content */}
        <div className="flex min-h-0 flex-1 flex-col px-8 py-4">
          <div className="text-center">
            <p className="font-bold" style={{ fontSize: 22, letterSpacing: "-0.02em" }}>
              Good afternoon, Subham
            </p>
            <p style={{ fontSize: 11, color: tokens.mutedInk }}>
              Ask anything or tell {company} what you need
            </p>
            <div
              className={`mx-auto mt-3 flex items-center justify-between rounded-xl px-3 py-2 ${t}`}
              style={{
                maxWidth: 380,
                backgroundColor: tokens.card,
                border: `1px solid ${tokens.border}`,
                ...ring("card"),
              }}
            >
              <span className="flex items-center gap-2" style={{ fontSize: 11, color: tokens.mutedInk }}>
                <span className="grid grid-cols-2 gap-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span className={`h-1.5 w-1.5 rounded-full ${t}`} style={{ backgroundColor: tokens.marker }} />
                </span>
                Ask HQ AI anything...
              </span>
              <Send size={12} style={{ color: tokens.mutedInk }} />
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
              {["Summarize my latest document", "Create a task", "Schedule an appointment"].map((p) => (
                <span
                  key={p}
                  className={`rounded-full px-2.5 py-1 ${t}`}
                  style={{
                    fontSize: 9.5,
                    backgroundColor: tokens.card,
                    border: `1px solid ${tokens.border}`,
                  }}
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-12 gap-4">
            <div className="col-span-7">
              <p
                className="mb-1.5 font-bold uppercase"
                style={{ fontSize: 9, letterSpacing: "0.08em", color: tokens.mutedInk }}
              >
                Your Work
              </p>
              {[
                { title: "Enforce access cache in Docs", due: "Today", done: true },
                { title: "Ship recurring calendar sync", due: "Tomorrow", done: false },
              ].map((w) => (
                <div
                  key={w.title}
                  className={`mb-1.5 flex items-center justify-between rounded-lg px-3 py-2 ${t}`}
                  style={{
                    backgroundColor: tokens.card,
                    border: `1px solid ${tokens.border}`,
                    ...ring("card"),
                  }}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full ${t}`}
                      style={{
                        border: `1.5px solid ${w.done ? tokens.primary : tokens.border}`,
                        backgroundColor: w.done ? tokens.primary : "transparent",
                      }}
                    >
                      {w.done && <Check size={9} strokeWidth={3} color="#fff" />}
                    </span>
                    <span
                      className="truncate font-medium"
                      style={{
                        fontSize: 11,
                        textDecoration: w.done ? "line-through" : "none",
                        color: w.done ? tokens.mutedInk : tokens.ink,
                      }}
                    >
                      {w.title}
                    </span>
                  </span>
                  <span
                    className={`shrink-0 font-mono ${t}`}
                    style={{ fontSize: 9.5, color: w.done ? tokens.marker : tokens.mutedInk }}
                  >
                    {w.due}
                  </span>
                </div>
              ))}
            </div>

            <div className="col-span-5">
              <p
                className="mb-1.5 font-bold uppercase"
                style={{ fontSize: 9, letterSpacing: "0.08em", color: tokens.mutedInk }}
              >
                Upcoming Events
              </p>
              <div
                className={`flex flex-col items-center justify-center rounded-lg px-3 py-3 text-center ${t}`}
                style={{
                  backgroundColor: tokens.card,
                  border: `1px solid ${tokens.border}`,
                  ...ring("card"),
                }}
              >
                <p className="font-semibold" style={{ fontSize: 11 }}>
                  No meetings left today
                </p>
                <span
                  className={`mt-2 flex items-center gap-1 rounded-lg px-2.5 py-1 font-semibold text-white ${t}`}
                  style={{ fontSize: 10, backgroundColor: tokens.primary }}
                >
                  <Plus size={10} />
                  Schedule Meet
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 min-h-0 flex-1">
            <p
              className="mb-1.5 font-bold uppercase"
              style={{ fontSize: 9, letterSpacing: "0.08em", color: tokens.mutedInk }}
            >
              Recent Activity
            </p>
            <div className="grid grid-cols-4 gap-3">
              {["Product Launch Spec", "Q4 Strategy & OKRs", "Security Checklist", "Onboarding Playbook"].map((d, i) => (
                <div
                  key={d}
                  className={`overflow-hidden rounded-lg ${t}`}
                  style={{
                    backgroundColor: tokens.card,
                    border: `1px solid ${tokens.border}`,
                    ...ring("card"),
                  }}
                >
                  <div
                    className={`flex h-9 items-center justify-center ${t}`}
                    style={{ backgroundColor: tokens.panel, borderBottom: `1px solid ${tokens.border}` }}
                  >
                    {i === 1 ? (
                      <Lightbulb size={15} style={{ color: tokens.marker }} />
                    ) : (
                      <FileText size={15} style={{ color: tokens.mutedInk }} />
                    )}
                  </div>
                  <p className="truncate px-2.5 pt-1.5 pb-2 font-semibold" style={{ fontSize: 10.5 }}>
                    {d}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WorkspaceBrandingStage({ active }) {
  const [themeIdx, setThemeIdx] = useState(0);
  const [customOverrides, setCustomOverrides] = useState(null);
  const [editingField, setEditingField] = useState("canvas");
  const [fit, setFit] = useState({ scale: 0.6, left: 0, top: 0 });
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!active || customOverrides) return undefined;
    const timers = [
      setTimeout(() => setEditingField("rail"), 900),
      setTimeout(() => {
        setThemeIdx(1);
        setEditingField("canvas");
      }, 2200),
      setTimeout(() => setEditingField("panel"), 3300),
      setTimeout(() => {
        setThemeIdx(2);
        setEditingField("card");
      }, 4600),
    ];
    return () => timers.forEach(clearTimeout);
  }, [active, customOverrides]);

  // Scale the fixed-size mini screen to fit whatever space the card gives it
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(() => {
      const w = el.clientWidth;
      setFit({ scale: w / MINI_W, left: 0, top: 0 });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const baseTheme = FULL_CUSTOM_THEMES[themeIdx] || FULL_CUSTOM_THEMES[0];
  const tokens = customOverrides || baseTheme.tokens;

  const handleColorPick = (key, hex) => {
    setEditingField(key);
    setCustomOverrides((prev) => ({
      ...(prev || baseTheme.tokens),
      [key]: hex.toUpperCase(),
    }));
  };

  const selectPreset = (idx) => {
    setCustomOverrides(null);
    setThemeIdx(idx);
  };

  return (
    <div className="flex h-full w-full flex-col gap-3 bg-[#FAFAFA] p-3.5 text-left">
      {/* Controls: logo + every color token */}
      <div className="shrink-0 rounded-2xl border border-zinc-200/90 bg-white p-3 shadow-2xs">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg shadow-2xs transition-colors duration-500"
              style={{ backgroundColor: tokens.rail }}
            >
              <CustomTenantLogo id={baseTheme.id} color={tokens.railText} />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12px] font-bold leading-tight text-zinc-950">
                {baseTheme.company}
              </p>
              <p className="truncate font-mono text-[9.5px] text-zinc-400">
                {baseTheme.logoFile}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-[9.5px] font-semibold text-zinc-700">
              <Upload size={10} />
              Upload logo
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden text-[10px] font-semibold uppercase tracking-wider text-zinc-400 sm:inline">
              {customOverrides ? "Custom theme" : baseTheme.modeLabel}
            </span>
            <div className="flex items-center gap-1.5">
              {FULL_CUSTOM_THEMES.map((th, idx) => (
                <button
                  key={th.id}
                  type="button"
                  tabIndex={-1}
                  onClick={() => selectPreset(idx)}
                  title={th.modeLabel}
                  className={`h-4 w-4 rounded-full transition-transform cursor-pointer ${
                    !customOverrides && themeIdx === idx
                      ? "scale-110 ring-2 ring-zinc-900 ring-offset-1"
                      : "opacity-70 hover:opacity-100"
                  }`}
                  style={{ backgroundColor: th.tokens.primary }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-2.5 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
          {TOKEN_FIELDS.map((field) => {
            const hex = tokens[field.key];
            const isHighlighted = editingField === field.key;
            return (
              <label
                key={field.key}
                className={`relative flex cursor-pointer items-center gap-1.5 rounded-lg border px-1.5 py-1.5 transition-all ${
                  isHighlighted
                    ? "border-zinc-900 bg-zinc-50 shadow-2xs"
                    : "border-zinc-200/85 bg-white hover:border-zinc-300"
                }`}
              >
                <span
                  className="relative h-4.5 w-4.5 shrink-0 rounded-md border border-black/15 transition-colors duration-500"
                  style={{ backgroundColor: hex }}
                >
                  <input
                    type="color"
                    tabIndex={-1}
                    value={hex}
                    onChange={(e) => handleColorPick(field.key, e.target.value)}
                    className="absolute inset-0 cursor-pointer opacity-0"
                    aria-label={`Customize ${field.label}`}
                  />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[9px] font-semibold leading-none text-zinc-600">
                    {field.label}
                  </p>
                  <p className="mt-0.5 font-mono text-[9px] font-bold uppercase leading-none text-zinc-900">
                    {hex}
                  </p>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Authentic miniature of the real Overview screen */}
      <div
        ref={wrapRef}
        className="relative w-full shrink-0 overflow-hidden rounded-xl border border-zinc-200/90 bg-zinc-100 shadow-2xs"
        style={{ aspectRatio: `${MINI_W} / ${MINI_H}` }}
      >
        <div
          className="absolute"
          style={{
            width: MINI_W,
            height: MINI_H,
            left: fit.left,
            top: fit.top,
            transform: `scale(${fit.scale})`,
            transformOrigin: "top left",
          }}
        >
          <MiniOverviewScreen
            tokens={tokens}
            company={baseTheme.company}
            logoId={baseTheme.id}
            highlight={editingField}
          />
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   3. 60-SECOND CUSTOM SUBDOMAIN WORKSPACE SETUP (Zero internal tech names)
   ───────────────────────────────────────────────────────────────────────── */
const SETUP_STEPS = [
  { label: "Claim dedicated northstar.hqconnect.xyz address", status: "Verified" },
  { label: "Create default team channels, boards, and shared drive", status: "Ready" },
  { label: "Apply custom workspace logo and brand theme", status: "Applied" },
  { label: "Enable Owner, Admin, and Member role permissions", status: "Active" },
];

function TenantSubdomainStage({ active }) {
  const [doneSteps, setDoneSteps] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    const timers = [
      setTimeout(() => setDoneSteps(1), 1500),
      setTimeout(() => setDoneSteps(2), 2400),
      setTimeout(() => setDoneSteps(3), 3300),
      setTimeout(() => setDoneSteps(4), 4200),
    ];
    return () => timers.forEach(clearTimeout);
  }, [active]);

  const slug = useSmoothTypewriter("northstar", {
    typing: active,
    done: doneSteps >= 1,
    initialChars: 0,
    charMs: 80,
  });

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#FAFAFA] p-5 sm:p-7 text-left">
      <div className="rounded-2xl border border-zinc-200/95 bg-white p-4 shadow-2xs">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-semibold text-zinc-500">
            Dedicated Workspace Domain
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold transition-colors ${
              doneSteps >= 4
                ? "bg-[#ECFDF5] text-emerald-700 border border-emerald-200"
                : "bg-zinc-100 text-zinc-600"
            }`}
          >
            <Globe size={10} />
            {doneSteps >= 4 ? "Workspace Live" : "Setting up..."}
          </span>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50/80 px-3.5 py-2.5 font-mono text-[13px]">
          <div className="flex items-center min-w-0">
            <Lock size={12.5} className="mr-2 shrink-0 text-emerald-600" />
            <span className="text-zinc-400">https://</span>
            <span className="font-bold text-zinc-950">{slug || "team"}</span>
            {doneSteps === 0 && <span className="hq-input-caret" />}
            <span className="text-zinc-500">.hqconnect.xyz</span>
          </div>
          <Rocket
            size={14}
            className={doneSteps >= 4 ? "text-[#DC2626]" : "text-zinc-400"}
          />
        </div>
      </div>

      <div className="my-auto rounded-2xl border border-zinc-200/95 bg-white p-4 shadow-2xs space-y-2.5">
        {SETUP_STEPS.map((s, idx) => {
          const completed = doneSteps > idx;
          const running = doneSteps === idx;
          return (
            <div
              key={s.label}
              className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2 transition-colors ${
                completed
                  ? "bg-zinc-50/90 text-zinc-900"
                  : running
                  ? "bg-orange-50/40 text-zinc-900"
                  : "text-zinc-400"
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {completed ? (
                  <motion.span
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 420, damping: 22 }}
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"
                  >
                    <Check size={11} strokeWidth={3} />
                  </motion.span>
                ) : (
                  <span
                    className={`h-5 w-5 shrink-0 rounded-full border-2 ${
                      running
                        ? "border-[#DC2626] border-t-transparent animate-spin"
                        : "border-zinc-200"
                    }`}
                  />
                )}
                <span className="truncate text-[12px] font-medium">
                  {s.label}
                </span>
              </div>

              <span
                className={`shrink-0 font-mono text-[10.5px] font-semibold ${
                  completed ? "text-emerald-700" : "text-zinc-300"
                }`}
              >
                {completed ? s.status : "..."}
              </span>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200/85 bg-white px-4 py-2.5">
        <span className="text-[11.5px] font-semibold text-zinc-700">
          Team roles configured
        </span>
        <div className="flex items-center gap-1.5 text-[10.5px] font-semibold">
          <span className="rounded-full border border-zinc-200 bg-zinc-900 px-2.5 py-0.5 text-white">
            Owner
          </span>
          <span className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 text-zinc-700">
            Admin
          </span>
          <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-zinc-600">
            Member
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   4. LIVE PROJECT VELOCITY & ADMIN AUDIT LOG STREAM
   ───────────────────────────────────────────────────────────────────────── */
const AUDIT_EVENTS = [
  {
    action: "member.role_changed",
    detail: "Alex Kumar promoted to Admin",
    time: "Just now",
  },
  {
    action: "branding.theme_updated",
    detail: "Workspace logo & light palette published",
    time: "14s ago",
  },
  {
    action: "file.shared",
    detail: "northstar-msa-signed.pdf shared with team",
    time: "32s ago",
  },
];

const STATUS_BARS = [
  { label: "Done", count: 18, pct: 78, color: "bg-emerald-500" },
  { label: "In Review", count: 4, pct: 42, color: "bg-[#DC2626]" },
  { label: "In Progress", count: 3, pct: 32, color: "bg-amber-500" },
  { label: "To Do", count: 2, pct: 18, color: "bg-zinc-400" },
];

function VelocityAuditStage({ active }) {
  const [visibleLogs, setVisibleLogs] = useState(1);
  const [barsReady, setBarsReady] = useState(false);

  useEffect(() => {
    if (!active) return undefined;
    const timers = [
      setTimeout(() => setBarsReady(true), 250),
      setTimeout(() => setVisibleLogs(2), 1600),
      setTimeout(() => setVisibleLogs(3), 3200),
    ];
    return () => timers.forEach(clearTimeout);
  }, [active]);

  return (
    <div className="flex h-full w-full flex-col justify-between bg-white p-5 sm:p-7 text-left gap-4">
      <div className="rounded-2xl border border-zinc-200/90 bg-[#FAFAFA] p-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-400">
              Project Insights
            </p>
            <p className="text-[14px] font-bold text-zinc-950">
              Workflow Execution Velocity
            </p>
          </div>
          <span className="rounded-xl border border-emerald-200 bg-[#ECFDF5] px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-800">
            27 Issues · On Track
          </span>
        </div>

        <div className="space-y-2.5">
          {STATUS_BARS.map((bar, i) => (
            <div key={bar.label} className="grid grid-cols-12 items-center gap-2 text-[11.5px]">
              <span className="col-span-3 font-medium text-zinc-700 truncate">
                {bar.label}
              </span>
              <div className="col-span-7 h-2 overflow-hidden rounded-full bg-zinc-200/70">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: barsReady ? `${bar.pct}%` : "0%" }}
                  transition={{
                    duration: 0.75,
                    delay: i * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`h-full rounded-full ${bar.color}`}
                />
              </div>
              <span className="col-span-2 text-right font-mono text-[10.5px] font-semibold text-zinc-600 tabular-nums">
                {bar.count}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-2xs overflow-hidden">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
            Workspace Activity &amp; Audit Log
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-700 font-semibold">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live
          </span>
        </div>

        <div className="space-y-2 my-auto">
          {AUDIT_EVENTS.slice(0, visibleLogs).map((ev) => (
            <motion.div
              key={ev.action}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-between gap-2 rounded-xl border border-zinc-100 bg-zinc-50/70 px-3 py-2 text-[11px]"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <code className="rounded bg-white px-1.5 py-0.2 font-mono text-[10px] font-semibold text-[#DC2626] border border-zinc-200/80">
                    {ev.action}
                  </code>
                  <span className="truncate font-medium text-zinc-800">
                    {ev.detail}
                  </span>
                </div>
              </div>
              <span className="shrink-0 font-mono text-[9.5px] text-zinc-400">
                {ev.time}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   MAIN SECTION: WORKSPACE CONTROL, BRANDING & VELOCITY SPOTLIGHT
   ───────────────────────────────────────────────────────────────────────── */
const SPOTLIGHT_CHAPTERS = [
  {
    id: "custom-branding",
    serviceSlug: "org",
    tag: "Full Theme & Logo Studio",
    title: "Build completely custom themes around your brand",
    summary:
      "Customize every single color across canvases, sidebars, cards, buttons, borders, and accents alongside your own company logos to create an entirely bespoke Light or Dark workspace.",
    highlights: [
      "Every surface, sidebar, button, and accent color is editable",
      "Upload custom Light, Dark rail, and favicon logos per tenant",
    ],
    Icon: Palette,
    StageComponent: WorkspaceBrandingStage,
  },
  {
    id: "custom-subdomain",
    serviceSlug: "org",
    tag: "Dedicated Subdomain",
    title: "Launch your own workspace URL in 60 seconds",
    summary:
      "Claim a clean <your-team>.hqconnect.xyz address with private spaces, shared storage, and built-in Owner, Admin, and Member permissions ready immediately.",
    highlights: [
      "Dedicated <team>.hqconnect.xyz workspace address",
      "Granular Owner, Admin, and Member role controls",
    ],
    Icon: Rocket,
    StageComponent: TenantSubdomainStage,
  },
  {
    id: "federated-cmd-k",
    serviceSlug: "search",
    tag: "⌘K Instant Jump",
    title: "Find anything across your workspace in one keystroke",
    summary:
      "Press ⌘K from any screen to jump straight to tasks, docs, channel messages, shared files, or recorded meeting moments without digging through folders.",
    highlights: [
      "Keyboard-first navigation across all 10 modules",
      "Permission-respecting results tailored to each member",
    ],
    Icon: Search,
    StageComponent: CommandPaletteStage,
  },
  {
    id: "velocity-audit",
    serviceSlug: "analytics",
    tag: "Insights & Governance",
    title: "Real-time sprint velocity and admin audit logs",
    summary:
      "Track execution progress from live board activity without status meetings, while admins keep a clear log of role, branding, and sharing updates.",
    highlights: [
      "Live workflow status and team workload charts",
      "Filterable organization audit log for admins",
    ],
    Icon: BarChart2,
    StageComponent: VelocityAuditStage,
  },
];

export default function WorkflowSpotlight() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);
  const reduce = useReducedMotion();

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

  useEffect(() => {
    if (reduce || paused || !inView) return undefined;
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % SPOTLIGHT_CHAPTERS.length);
    }, CHAPTER_DURATION_MS);
    return () => clearTimeout(timer);
  }, [activeIndex, reduce, paused, inView]);

  const current = SPOTLIGHT_CHAPTERS[activeIndex] || SPOTLIGHT_CHAPTERS[0];
  const ActiveStage = current.StageComponent;

  return (
    <section
      id="spotlight"
      ref={sectionRef}
      className="relative border-y border-zinc-200/80 bg-[#FAFAFA] py-24 sm:py-32 overflow-hidden scroll-mt-20"
    >
      <style>{`
        @keyframes hqSpotlightProgress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12 sm:mb-16 text-left"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 shadow-2xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
            Built for your organization
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.03em] text-zinc-950 leading-[1.12]">
            Your brand, your domain,{" "}
            <span className="text-zinc-500">total workspace control.</span>
          </h2>
          <p className="mt-3.5 text-base sm:text-[17px] text-zinc-500 leading-relaxed">
            Customize your workspace theme and logos, launch on a dedicated
            subdomain, and give leaders instant visibility across every team.
          </p>
        </motion.div>

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
        >
          {/* Left 5 Cols: Chapter Selector */}
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {SPOTLIGHT_CHAPTERS.map((ch, idx) => {
              const Icon = ch.Icon;
              const isActive = idx === activeIndex;

              return (
                <div
                  key={ch.id}
                  onClick={!isActive ? () => setActiveIndex(idx) : undefined}
                  className={`group relative overflow-hidden rounded-2xl border p-4 sm:p-5 text-left transition-[background-color,border-color,box-shadow] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "border-zinc-200/95 bg-white shadow-card"
                      : "border-transparent bg-transparent hover:bg-white/70 hover:border-zinc-200/60 cursor-pointer"
                  }`}
                >
                  <span
                    className={`absolute left-0 top-4 bottom-4 w-[3px] rounded-r-full bg-[#DC2626] origin-center transition-[transform,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"
                    }`}
                  />

                  {!reduce && isActive && (
                    <span
                      key={`sp-prog-${activeIndex}`}
                      className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] origin-left bg-[#DC2626]/25"
                      style={{
                        animation: `hqSpotlightProgress ${CHAPTER_DURATION_MS}ms linear forwards`,
                        animationPlayState: paused || !inView ? "paused" : "running",
                      }}
                    />
                  )}

                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIndex(idx);
                    }}
                    className="flex w-full items-start gap-3.5 pl-1 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 rounded-lg"
                  >
                    <span
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 ${
                        isActive
                          ? "border-zinc-900 bg-[#0A0A0A] text-white"
                          : "border-zinc-200 bg-white text-zinc-500 group-hover:text-zinc-900"
                      }`}
                    >
                      <Icon size={16} strokeWidth={1.9} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <span
                        className={`font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors duration-300 ${
                          isActive ? "text-[#DC2626]" : "text-zinc-500"
                        }`}
                      >
                        {ch.tag}
                      </span>

                      <h3
                        className={`mt-1 text-[15.5px] font-bold tracking-tight transition-colors duration-300 ${
                          isActive
                            ? "text-zinc-950"
                            : "text-zinc-700 group-hover:text-zinc-950"
                        }`}
                      >
                        {ch.title}
                      </h3>
                    </div>
                  </button>

                  <div
                    aria-hidden={!isActive}
                    inert={!isActive ? "" : undefined}
                    className={`pl-[54px] grid transition-[grid-template-rows,opacity,margin] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "grid-rows-[1fr] opacity-100 mt-2"
                        : "grid-rows-[0fr] opacity-0 mt-0 pointer-events-none"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="text-[13.5px] text-zinc-500 leading-relaxed">
                        {ch.summary}
                      </p>

                      <ul className="mt-3 space-y-1.5">
                        {ch.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-[12px] font-medium text-zinc-700"
                          >
                            <Check
                              size={12.5}
                              strokeWidth={2.5}
                              className="shrink-0 text-emerald-600"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-3.5 pt-2 border-t border-zinc-100">
                        <Link
                          to={`/services/${ch.serviceSlug}`}
                          tabIndex={isActive ? 0 : -1}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex min-h-[28px] py-1 items-center gap-1.5 text-[12.5px] font-semibold text-zinc-900 hover:text-[#DC2626] transition-colors"
                        >
                          <span>Explore {ch.tag}</span>
                          <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right 7 Cols: Interactive Animated Stage */}
          <div
            aria-hidden="true"
            className="lg:col-span-7 overflow-hidden rounded-2xl border border-zinc-200/95 bg-white shadow-card-lg ring-1 ring-zinc-950/[0.03]"
          >
            <div className="flex h-11 items-center justify-between border-b border-zinc-200/80 bg-[#FAFAFA] px-4">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                </div>
                <span className="ml-2 rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-600">
                  {current.tag}
                </span>
              </div>

              <span className="font-mono text-[10px] text-zinc-500">
                {paused ? "Paused" : `0${activeIndex + 1} / 04`}
              </span>
            </div>

            <div className="relative h-[470px] sm:h-[540px] overflow-hidden bg-white">
              <AnimatePresence initial={false}>
                <motion.div
                  key={current.id}
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 bg-white"
                >
                  <ActiveStage active={!reduce && inView} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
