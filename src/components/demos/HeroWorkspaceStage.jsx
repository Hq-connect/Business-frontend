import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BarChart2,
  Bell,
  BellOff,
  Calendar,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  Clock,
  FilePlus,
  FileText,
  Folder,
  FolderPlus,
  Hash,
  Home,
  Kanban,
  LayoutGrid,
  Lightbulb,
  List,
  MessageCircle,
  MessageSquare,
  PanelLeft,
  Phone,
  PlayCircle,
  Plus,
  Radio,
  Repeat,
  Search,
  Settings,
  Share2,
  Sparkles,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
  Video,
} from "lucide-react";
import Logo from "../mockup/Logo";
import HomeOverviewDemo from "./HomeOverviewDemo";

const loadTasksDemo = () => import("./TasksDemo");
const loadDocsDemo = () => import("./DocsDemo");
const loadChatDemo = () => import("./ChatDemo");
const loadDriveDemo = () => import("./DriveDemo");
const loadMeetsDemo = () => import("./MeetsDemo");
const loadCalendarDemo = () => import("./CalendarDemo");

const TasksDemo = lazy(loadTasksDemo);
const DocsDemo = lazy(loadDocsDemo);
const ChatDemo = lazy(loadChatDemo);
const DriveDemo = lazy(loadDriveDemo);
const MeetsDemo = lazy(loadMeetsDemo);
const CalendarDemo = lazy(loadCalendarDemo);

/* Exact Primary Rail items from HQ Connect Screenshots 1-7 */
const PRIMARY_RAIL_MAIN = [
  { id: "home", label: "Home", Icon: Home, interactive: true },
  { id: "tasks", label: "Tasks", Icon: CheckSquare, interactive: true },
  { id: "docs", label: "Docs", Icon: FileText, interactive: true },
  { id: "files", label: "Files", Icon: Folder, interactive: true },
  { id: "meets", label: "Meets", Icon: Video, interactive: true },
  { id: "calendar", label: "Calendar", Icon: Calendar, interactive: true },
  { id: "ai", label: "Ask AI", Icon: Sparkles, targetTab: "home" },
  { id: "chats", label: "Chats", Icon: MessageSquare, interactive: true },
];

const HERO_TABS = [
  {
    id: "home",
    pillLabel: "Overview",
    headerTitle: "Overview",
    headerBadge: "Command center",
    Icon: Home,
  },
  {
    id: "tasks",
    pillLabel: "Tasks & Boards",
    headerTitle: "Tasks & Projects",
    headerBadge: "Execution",
    Icon: CheckSquare,
  },
  {
    id: "chats",
    pillLabel: "Messages",
    headerTitle: "Messages",
    headerBadge: "Real-time",
    Icon: MessageSquare,
  },
  {
    id: "calendar",
    pillLabel: "Calendar",
    headerTitle: "Calendar",
    headerBadge: "Schedule",
    Icon: Calendar,
  },
  {
    id: "docs",
    pillLabel: "Docs & Wiki",
    headerTitle: "Docs & Wiki",
    headerBadge: "Knowledge Base",
    Icon: FileText,
  },
  {
    id: "files",
    pillLabel: "Files",
    headerTitle: "Files",
    headerBadge: "Cloud Drive",
    Icon: Folder,
  },
  {
    id: "meets",
    pillLabel: "Meets",
    headerTitle: "Meets",
    headerBadge: "HD Video",
    Icon: Video,
  },
];

/* Exact Secondary Sidebar UI & Color Code from Screenshots 1-7 */
function SecondarySidebarContent({ activeTab, onSelectTab }) {
  if (activeTab === "home") {
    // Exact Screenshot 1: Home Secondary Sidebar
    return (
      <div className="flex flex-1 flex-col p-3 text-left">
        <p className="px-2.5 pb-2 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
          Workspace
        </p>
        <div className="space-y-0.5 text-[12.5px]">
          <div className="relative flex items-center gap-2.5 rounded-xl bg-[#F4F4F5] px-3 py-2 font-semibold text-zinc-950">
            <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#DC2626]" />
            <LayoutGrid size={14} className="text-zinc-950" />
            <span>Overview</span>
          </div>
          <button
            type="button"
            tabIndex={-1}
            onClick={() => onSelectTab("tasks")}
            className="flex w-full items-center justify-between rounded-xl px-3 py-1.5 text-zinc-500 hover:bg-zinc-50 cursor-pointer"
          >
            <span className="inline-flex items-center gap-2.5">
              <UserCheck size={14} className="text-zinc-400" />
              My Tasks
            </span>
            <span className="rounded-full bg-zinc-100 px-1.5 py-0.2 font-mono text-[10px] font-semibold text-zinc-600">
              2
            </span>
          </button>
          <button
            type="button"
            tabIndex={-1}
            onClick={() => onSelectTab("calendar")}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-1.5 text-zinc-500 hover:bg-zinc-50 cursor-pointer"
          >
            <Video size={14} className="text-zinc-400" />
            <span>Meets &amp; Schedule</span>
          </button>
          <button
            type="button"
            tabIndex={-1}
            onClick={() => onSelectTab("docs")}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-1.5 text-zinc-500 hover:bg-zinc-50 cursor-pointer"
          >
            <FileText size={14} className="text-zinc-400" />
            <span>Knowledge Docs</span>
          </button>
          <button
            type="button"
            tabIndex={-1}
            onClick={() => onSelectTab("chats")}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-1.5 text-zinc-500 hover:bg-zinc-50 cursor-pointer"
          >
            <MessageCircle size={14} className="text-zinc-400" />
            <span>Direct Messages</span>
          </button>
        </div>

        <div className="mt-6 flex items-center justify-between px-2.5 pb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
            Your Spaces
          </span>
          <Plus size={13} className="text-zinc-400" />
        </div>
        <div className="space-y-1 text-[12px]">
          <div className="flex items-center justify-between rounded-xl px-2.5 py-1.5 text-zinc-600">
            <span className="inline-flex items-center gap-2.5">
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#DCFCE7] text-[10px] font-bold text-[#15803D]">
                P
              </span>
              <span>Platform Core</span>
            </span>
            <span className="font-mono text-[9.5px] text-zinc-500">CORE</span>
          </div>
          <div className="flex items-center justify-between rounded-xl px-2.5 py-1.5 text-zinc-600">
            <span className="inline-flex items-center gap-2.5">
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#FAE8FF] text-[10px] font-bold text-[#86198F]">
                H
              </span>
              <span>Hq Connect</span>
            </span>
            <span className="font-mono text-[9.5px] text-zinc-500">HQ</span>
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === "tasks") {
    // Exact Screenshot 2: Tasks Secondary Sidebar
    return (
      <div className="flex flex-1 flex-col p-3 text-left">
        <div className="mb-2.5 flex items-center gap-1.5 px-1.5 text-[11.5px] font-medium text-zinc-500">
          <ArrowLeft size={12.5} />
          <span>All Projects</span>
        </div>

        {/* Project Switcher Card */}
        <div className="mb-3.5 flex items-center justify-between rounded-2xl border border-zinc-200/85 bg-white p-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FAE8FF] text-[11px] font-bold text-[#86198F]">
              HC
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12.5px] font-bold text-zinc-950 leading-none">
                Hq Connect
              </p>
              <p className="mt-1 font-mono text-[9.5px] text-zinc-500 leading-none">
                HQ
              </p>
            </div>
          </div>
          <ChevronDown size={13} className="text-zinc-400" />
        </div>

        <div className="mb-3 h-px bg-zinc-100" />

        <p className="px-2.5 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
          Planning Views
        </p>
        <div className="space-y-0.5 text-[12.5px]">
          <div className="relative flex items-center gap-2.5 rounded-xl bg-[#F4F4F5] px-3 py-2 font-semibold text-zinc-950">
            <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#DC2626]" />
            <Kanban size={13.5} className="text-zinc-950" />
            <span>Kanban Board</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-zinc-500">
            <List size={14} className="text-zinc-400" />
            <span>List / Table View</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-zinc-500">
            <BarChart2 size={14} className="text-zinc-400" />
            <span>Project Insights</span>
          </div>
        </div>

        <p className="mt-4 px-2.5 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
          Quick Filters
        </p>
        <div className="space-y-0.5 text-[12px] text-zinc-500">
          <div className="flex items-center gap-2.5 px-3 py-1.5">
            <UserCheck size={13.5} className="text-zinc-400" />
            <span>Only My Issues</span>
          </div>
          <div className="flex items-center gap-2.5 px-3 py-1.5">
            <AlertCircle size={13.5} className="text-[#DC2626]" />
            <span>Urgent &amp; High</span>
          </div>
          <div className="flex items-center gap-2.5 px-3 py-1.5">
            <Clock size={13.5} className="text-amber-700" />
            <span>Due Soon</span>
          </div>
          <div className="flex items-center gap-2.5 px-3 py-1.5">
            <CheckCircle2 size={13.5} className="text-emerald-700" />
            <span>Completed</span>
          </div>
        </div>

        <p className="mt-4 px-2.5 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
          Team &amp; Access
        </p>
        <div className="flex items-center justify-between px-3 py-1.5 text-[12px] text-zinc-500">
          <span className="inline-flex items-center gap-2.5">
            <Users size={13.5} className="text-zinc-400" />
            Project Members
          </span>
          <span className="rounded-full bg-zinc-100 px-1.5 py-0.2 font-mono text-[10px] font-semibold text-zinc-600">
            4
          </span>
        </div>
      </div>
    );
  }

  if (activeTab === "docs") {
    // Exact Screenshot 3: Docs Secondary Sidebar
    return (
      <div className="flex flex-1 flex-col text-left">
        <div className="flex items-center justify-between border-b border-zinc-100 px-4 py-2.5">
          <span className="text-[10.5px] font-bold uppercase tracking-wider text-zinc-500">
            Docs
          </span>
          <div className="flex items-center gap-2 text-zinc-400">
            <FolderPlus size={13.5} />
            <FilePlus size={13.5} />
          </div>
        </div>

        <div className="p-3">
          <div className="mb-3 flex items-center gap-2 rounded-xl bg-[#F4F4F5] px-3 py-1.5 text-[11.5px] text-zinc-600">
            <Search size={12} className="text-zinc-400" />
            <span>Search docs...</span>
          </div>

          <div className="space-y-1 text-[12px]">
            <div className="flex items-center gap-2 px-2 py-1 font-medium text-zinc-800">
              <ChevronDown size={12} className="text-zinc-400" />
              <Folder size={14} className="fill-amber-400 text-amber-500" />
              <span>Architecture</span>
            </div>

            {/* Indented Folder Children */}
            <div className="pl-5 space-y-0.5 text-zinc-600">
              <div className="flex items-center gap-2 py-1 px-2">
                <FileText size={13} className="text-zinc-400" />
                <span className="truncate">Gateway Auth Flow</span>
              </div>
              <div className="flex items-center gap-2 py-1 px-2">
                <Lightbulb size={13} className="text-amber-500" />
                <span className="truncate">Design System Guidelines</span>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-[#F4F4F5] px-2.5 py-2 font-semibold text-zinc-950">
              <FileText size={13.5} className="shrink-0 text-zinc-500" />
              <span className="truncate">Product Launch Spec: Q4...</span>
            </div>

            <div className="flex items-center gap-2 px-2.5 py-1.5 text-zinc-600">
              <FileText size={13.5} className="shrink-0 text-zinc-400" />
              <span className="truncate">Q4 Product Launch Plan</span>
            </div>

            <div className="flex items-center gap-2 px-2.5 py-1.5 text-zinc-600">
              <Lightbulb size={13.5} className="shrink-0 text-amber-500" />
              <span className="truncate">Edge Rate Limit Spec</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === "files") {
    // Exact Screenshot 4: Files Secondary Sidebar
    return (
      <div className="flex flex-1 flex-col p-3 text-left">
        <p className="px-2.5 pb-2 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
          Files
        </p>
        <div className="space-y-0.5 text-[12.5px]">
          <div className="relative flex items-center gap-2.5 rounded-xl bg-[#F4F4F5] px-3 py-2 font-semibold text-zinc-950">
            <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#DC2626]" />
            <Folder size={14} className="text-zinc-950" />
            <span>All Files</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-zinc-500">
            <Share2 size={14} className="text-zinc-400" />
            <span>Starred</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-zinc-500">
            <Trash2 size={14} className="text-zinc-400" />
            <span>Trash</span>
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === "meets" || activeTab === "calendar") {
    // Exact Screenshots 5 & 6: MEETS & CALENDAR Secondary Sidebar!
    const isMeets = activeTab === "meets";
    return (
      <div className="flex flex-1 flex-col text-left">
        {/* Top Sub-Header with Solid Black Circle + Button */}
        <div className="flex items-center justify-between border-b border-zinc-100 px-3.5 py-3">
          <div>
            <p className="text-[9.5px] font-bold uppercase tracking-wider text-zinc-500 leading-none">
              Meets &amp; Calendar
            </p>
            <p className="mt-1 text-[11.5px] font-semibold text-zinc-900 leading-none">
              Rooms &amp; Conferencing
            </p>
          </div>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#18181B] text-white">
            <Plus size={13} />
          </span>
        </div>

        <div className="p-3">
          <p className="px-2.5 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
            Views
          </p>
          <div className="space-y-0.5 text-[12px]">
            <button
              type="button"
              tabIndex={-1}
              onClick={() => onSelectTab("meets")}
              className={`relative flex w-full items-center gap-2.5 rounded-xl px-3 py-2 cursor-pointer ${
                isMeets
                  ? "bg-[#F4F4F5] font-semibold text-zinc-950"
                  : "text-zinc-500 hover:bg-zinc-50"
              }`}
            >
              {isMeets && (
                <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#DC2626]" />
              )}
              <Video
                size={13.5}
                className={isMeets ? "text-zinc-950" : "text-zinc-400"}
              />
              <span>Upcoming &amp; Live</span>
            </button>

            <button
              type="button"
              tabIndex={-1}
              onClick={() => onSelectTab("calendar")}
              className={`relative flex w-full items-center gap-2.5 rounded-xl px-3 py-2 cursor-pointer ${
                !isMeets
                  ? "bg-[#F4F4F5] font-semibold text-zinc-950"
                  : "text-zinc-500 hover:bg-zinc-50"
              }`}
            >
              {!isMeets && (
                <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#DC2626]" />
              )}
              <Calendar
                size={13.5}
                className={!isMeets ? "text-[#DC2626]" : "text-zinc-400"}
              />
              <span>Calendar Schedule</span>
            </button>

            <div className="flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-zinc-500">
              <Repeat size={13.5} className="text-zinc-400" />
              <span>Recurring Series</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-zinc-500">
              <Clock size={13.5} className="text-zinc-400" />
              <span>Past Meetings</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-zinc-500">
              <PlayCircle size={13.5} className="text-zinc-400" />
              <span>Recorded Sessions</span>
            </div>
          </div>

          <p className="mt-4 px-2.5 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
            Quick Launch
          </p>
          <button
            type="button"
            tabIndex={-1}
            onClick={() => onSelectTab("meets")}
            className="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-white px-3 py-2 text-[12px] font-semibold text-zinc-900 shadow-2xs hover:bg-zinc-50 cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              Start Instant Room
            </span>
            <ArrowRight size={12.5} className="text-zinc-400" />
          </button>

          <div className="mt-4 flex items-center justify-between px-2.5 pb-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              Up Next
            </span>
            <span className="font-mono text-[10px] font-semibold text-zinc-500">
              2
            </span>
          </div>
          <div className="space-y-1.5 px-2 text-[11.5px]">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-medium text-zinc-800">
                <Radio size={12} className="text-zinc-400" />
                Design Crit
              </span>
              <span className="font-mono text-[10px] text-zinc-500">4:00 PM</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-medium text-zinc-800">
                <Radio size={12} className="text-zinc-400" />
                Sprint Sync
              </span>
              <span className="font-mono text-[10px] text-zinc-500">12:00 PM</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Exact Screenshot 7: Chats Secondary Sidebar
  return (
    <div className="flex flex-1 flex-col p-3 text-left">
      <p className="px-2.5 pb-2 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
        Chats
      </p>
      <div className="space-y-0.5 text-[12.5px]">
        <div className="flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-zinc-500">
          <MessageCircle size={14} className="text-zinc-400" />
          <span>Direct Messages</span>
        </div>
        <div className="relative flex items-center gap-2.5 rounded-xl bg-[#F4F4F5] px-3 py-2 font-semibold text-zinc-950">
          <Hash size={14} className="text-zinc-950" />
          <span>Channels</span>
        </div>
        <div className="flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-zinc-500">
          <Users size={14} className="text-zinc-400" />
          <span>Group Chats</span>
        </div>
        <div className="flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-zinc-500">
          <BellOff size={14} className="text-zinc-400" />
          <span>Muted</span>
        </div>
      </div>
    </div>
  );
}

const DEMO_BY_TAB = {
  home: HomeOverviewDemo,
  tasks: TasksDemo,
  chats: ChatDemo,
  calendar: CalendarDemo,
  docs: DocsDemo,
  files: DriveDemo,
  meets: MeetsDemo,
};

export default function HeroWorkspaceStage() {
  // Starts on Overview, then auto-advances through every module in tab order
  const [activeTab, setActiveTab] = useState("home");
  const currentMeta =
    HERO_TABS.find((t) => t.id === activeTab) || HERO_TABS[0];
  const HeaderIcon = currentMeta.Icon;
  const ActiveDemo = DEMO_BY_TAB[activeTab] || HomeOverviewDemo;

  useEffect(() => {
    const timer = setTimeout(() => {
      loadTasksDemo();
      loadDocsDemo();
      loadChatDemo();
      loadDriveDemo();
      loadMeetsDemo();
      loadCalendarDemo();
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const advance = useCallback(() => {
    setActiveTab((prev) => {
      const idx = HERO_TABS.findIndex((t) => t.id === prev);
      return HERO_TABS[(idx + 1) % HERO_TABS.length].id;
    });
  }, []);

  return (
    <div
      id="workspace"
      className="hq-hero-perspective w-full max-w-[1340px] mx-auto mt-10 sm:mt-12"
    >
      {/* Interactive Module Switcher Bar Above Frame */}
      <div className="mb-4 flex flex-wrap items-center justify-center gap-1.5 px-2">
        {HERO_TABS.map((tab) => {
          const Icon = tab.Icon;
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`relative inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                isActive
                  ? "text-zinc-950"
                  : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/80"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="heroModuleActivePill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-lg border border-zinc-200/90 bg-white shadow-2xs"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                <Icon
                  size={14}
                  strokeWidth={2}
                  className={isActive ? "text-[#DC2626]" : "text-zinc-500"}
                />
                <span>{tab.pillLabel}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Exact HQ Connect Shell: #0A0A0A Dark Primary Rail + Pure White Secondary Sidebar + Main Canvas */}
      <div
        aria-hidden="true"
        className="hq-hero-rise overflow-hidden rounded-2xl border border-zinc-200/95 bg-white shadow-card-lg ring-1 ring-zinc-950/[0.04]"
      >
        <div className="flex h-[560px] sm:h-[620px] lg:h-[670px]">
          {/* 1. Primary Dark Icon Rail (#0A0A0A + All-White HQ Emblem + #1E1E22 Active Pill + #DC2626 Red Bar) */}
          <aside className="flex w-[58px] sm:w-[64px] shrink-0 flex-col items-center justify-between bg-[#0A0A0A] py-3.5 text-[#8E8E93]">
            <div className="flex w-full flex-col items-center">
              <div className="mb-3 flex h-8 w-8 items-center justify-center">
                <Logo iconOnly allWhite className="h-5.5 w-5.5" />
              </div>

              <div className="flex w-full flex-col items-center gap-1">
                {PRIMARY_RAIL_MAIN.map((item) => {
                  const Icon = item.Icon;
                  const isActive = item.id === activeTab;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      tabIndex={-1}
                      onClick={() =>
                        setActiveTab(item.interactive ? item.id : item.targetTab)
                      }
                      className={`relative flex w-[50px] flex-col items-center justify-center gap-1 rounded-xl py-1.5 transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#1E1E22] text-white"
                          : "text-[#8E8E93] hover:bg-white/[0.06] hover:text-zinc-200"
                      }`}
                    >
                      {isActive && (
                        <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#DC2626]" />
                      )}
                      <Icon size={15.5} strokeWidth={isActive ? 2.1 : 1.75} />
                      <span
                        className={`text-[9px] leading-none ${
                          isActive ? "font-semibold text-white" : "font-medium"
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}

                <div className="my-1 h-px w-7 bg-white/10" />

                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => setActiveTab("meets")}
                  className="flex w-[50px] flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[#8E8E93] hover:bg-white/[0.06] hover:text-zinc-200 cursor-pointer"
                >
                  <Video size={15} strokeWidth={1.75} />
                  <span className="text-[9px] font-medium leading-none">Video</span>
                </button>
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => setActiveTab("meets")}
                  className="flex w-[50px] flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[#8E8E93] hover:bg-white/[0.06] hover:text-zinc-200 cursor-pointer"
                >
                  <Phone size={15} strokeWidth={1.75} />
                  <span className="text-[9px] font-medium leading-none">Calls</span>
                </button>
              </div>
            </div>

            <div className="hidden sm:flex flex-col items-center gap-2.5 border-t border-white/10 pt-3 w-9 text-[#8E8E93]">
              <UserPlus size={15} />
              <Settings size={15} />
              <PanelLeft size={15} />
            </div>
          </aside>

          {/* 2. Pure White Secondary Sidebar ("HQ connect" + Rounded-Full "Owner" Pill + Exact Views) */}
          <aside className="hidden md:flex w-[224px] shrink-0 flex-col border-r border-zinc-200/80 bg-white">
            <div className="flex h-12 shrink-0 items-center justify-between border-b border-zinc-200/70 px-4">
              <span className="text-[13.5px] font-bold tracking-tight text-zinc-950">
                HQ connect
              </span>
              <span className="rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 text-[10px] font-semibold text-zinc-700">
                Owner
              </span>
            </div>

            <SecondarySidebarContent
              activeTab={activeTab}
              onSelectTab={setActiveTab}
            />
          </aside>

          {/* 3. Main Workspace Right Column */}
          <div className="flex min-w-0 flex-1 flex-col bg-white">
            {/* Global Top Header (Exact Screenshot 6 & 7 Light Header!) */}
            <div className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-zinc-200/80 bg-white px-4">
              <div className="flex items-center gap-2 min-w-0">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#F4F4F5] text-zinc-600">
                  <HeaderIcon size={13} />
                </span>
                <span className="hidden sm:inline text-[12px] text-zinc-500">
                  Hq Connect
                </span>
                <span className="hidden sm:inline text-zinc-500">/</span>
                <span className="truncate text-[12.5px] font-bold text-zinc-950">
                  {currentMeta.headerTitle}
                </span>
                <span className="hidden lg:inline-block rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] text-zinc-500">
                  {currentMeta.headerBadge}
                </span>
              </div>

              {/* Center Quick-Jump Bar */}
              <div className="hidden sm:flex w-64 lg:w-[340px] items-center justify-between rounded-xl bg-[#F4F4F5] px-3 py-1.5 text-[11.5px] text-zinc-600">
                <span className="inline-flex items-center gap-2 truncate">
                  <Search size={12.5} className="shrink-0 text-zinc-400" />
                  Jump to pages, boards, docs, or actions...
                </span>
                <kbd className="rounded border border-zinc-200 bg-white px-1.5 py-0.2 font-mono text-[9.5px] font-medium text-zinc-500">
                  ⌘K
                </kbd>
              </div>

              {/* Right Utility Actions */}
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => setActiveTab("meets")}
                  className="hidden lg:inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-[11.5px] font-semibold text-zinc-800 hover:bg-zinc-50 cursor-pointer"
                >
                  <Plus size={12} />
                  New Meet
                </button>
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => setActiveTab("calendar")}
                  className="hidden sm:flex h-7 w-7 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 cursor-pointer"
                  aria-label="Open Calendar"
                >
                  <Calendar size={14.5} />
                </button>
                <span className="relative flex h-7 w-7 items-center justify-center text-zinc-500">
                  <Bell size={15} />
                  <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#DC2626] px-1 font-mono text-[9px] font-bold text-white">
                    14
                  </span>
                </span>
                <span className="hidden sm:block h-4 w-px bg-zinc-200" />
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-800 text-[10px] font-bold text-white ring-2 ring-zinc-100">
                  SD
                </span>
              </div>
            </div>

            {/* Active Module Canvas: smooth crossfade, auto-advances when each demo finishes */}
            <div className="relative flex-1 min-h-0 overflow-hidden bg-white">
              <AnimatePresence initial={false}>
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 bg-white"
                >
                  <Suspense fallback={<div className="h-full w-full bg-white" />}>
                    <ActiveDemo active onCycleComplete={advance} />
                  </Suspense>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
