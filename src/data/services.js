import {
  MessageCircle,
  Video,
  Upload,
  FileText,
  Calendar,
  CheckSquare,
  Search,
  Sparkles,
  BarChart2,
  Users,
} from "lucide-react";

/**
 * Central services data used by the landing page, nav dropdowns,
 * and individual service detail pages.
 */
const SERVICES = [
  {
    id: "communication",
    demoKey: "communication",
    demoBadge: "#Announcement · Slash Tasks",
    title: "Communication",
    headline: "The messaging platform your team deserves",
    body: "HQ has built-in channels, threads, and direct messaging. Everything your team needs to communicate clearly, right inside the same workspace where docs, tasks, and files live.",
    detailBody:
      "HQ Communication is a purpose-built messaging platform designed for modern teams. Unlike bolted-on chat features, HQ's messaging is deeply integrated with every other module so your tasks, docs, calendar, and files remain contextually linked to conversations.\n\nOrganize communication with persistent channels by team, project, or topic. Use slash commands to turn messages into tracked tasks inline, run quick channel polls, and keep discussions focused without leaving your workspace.",
    bullets: [
      "Persistent channels organized by team, project, or topic",
      "Slash commands that create tracked tasks inline from chat",
      "Built-in polls, threaded replies, and direct messaging",
    ],
    features: [
      {
        title: "Persistent Channels",
        desc: "Organize conversations by team, project, or topic with channels that retain full history.",
      },
      {
        title: "Threaded Replies",
        desc: "Keep conversations organized with threads that prevent important context from getting buried.",
      },
      {
        title: "Inline Slash Tasks",
        desc: "Convert any chat update into a tracked board task using /task without switching tabs.",
      },
      {
        title: "Rich Media Sharing",
        desc: "Share images, videos, code snippets, and files inline with full preview support.",
      },
      {
        title: "Smart Notifications",
        desc: "Prioritized alerts that surface mentions and decisions while keeping channels calm.",
      },
      {
        title: "Cross-Module Links",
        desc: "Reference tasks, docs, and calendar events directly in messages with rich previews.",
      },
    ],
    replaces: "Slack",
    Icon: MessageCircle,
    category: "Collaborate",
  },
  {
    id: "meetings",
    demoKey: "meetings",
    demoBadge: "Room HQ-814 · HD Video",
    title: "Meetings",
    headline: "Video calls that start where your work already is",
    body: "Launch HD video calls from any channel, document, or task in HQ. No external links, no app switching. Meet in context, record automatically, and keep room notes together.",
    detailBody:
      "HQ Meetings eliminates the friction of video conferencing by embedding it directly into your workspace. Start a call from any channel, document, or task without external invites or separate apps.\n\nShare your screen, record key sessions with one click, and chat inside the room dock while keeping your team's schedule and follow-up tasks synced automatically.",
    bullets: [
      "HD video, screen share, and recording built in",
      "Live room chat and participant status indicators",
      "One-click calls from messages, docs, and calendar",
    ],
    features: [
      {
        title: "One-Click Calls",
        desc: "Start video calls instantly from any channel, document, or task without external links.",
      },
      {
        title: "AI Meeting Summaries",
        desc: "Automatic structured summaries with action items and decisions after every recorded call.",
      },
      {
        title: "Screen Sharing",
        desc: "Share your screen, a specific window, or a tab cleanly inside the live room stage.",
      },
      {
        title: "Auto Recording",
        desc: "Record sessions straight into your workspace so teammates who missed the call can catch up.",
      },
      {
        title: "In-Room Chat",
        desc: "Share links, notes, and quick reactions in the side panel without interrupting the speaker.",
      },
      {
        title: "Calendar Integration",
        desc: "Meetings sync with HQ Calendar for scheduling, reminders, and recurring series.",
      },
    ],
    replaces: "Zoom / Teams",
    Icon: Video,
    category: "Collaborate",
  },
  {
    id: "filesharing",
    demoKey: "filesharing",
    demoBadge: "Shared Drive · Access Controls",
    title: "File Sharing",
    headline: "Your files, where your actual work lives",
    body: "Upload, preview, and collaborate on files right inside HQ alongside the conversations and tasks they belong to. No more digging through scattered drives.",
    detailBody:
      "HQ File Sharing brings your files into the same workspace where your conversations and tasks live. Switch between dense list tables and visual card grids, preview assets in-browser, and manage workspace-scoped links without leaving HQ.\n\nControl access per file or folder with instant Private or Public link toggles, clear ownership metadata, and unified search across every uploaded asset.",
    bullets: [
      "Instant Private and Public link permission toggles",
      "Switch smoothly between list table and visual card grid",
      "Granular permissions per file, folder, or workspace",
    ],
    features: [
      {
        title: "Version History",
        desc: "Track updates cleanly across workspace documents and restore earlier versions when needed.",
      },
      {
        title: "In-Browser Preview",
        desc: "Preview documents, images, slides, and exports directly without downloading external apps.",
      },
      {
        title: "Granular Permissions",
        desc: "Control access at the file, folder, or workspace level with role-based permissions.",
      },
      {
        title: "Content Search",
        desc: "Find files by title, owner, or project context from the global command bar.",
      },
      {
        title: "One-Click Link Sharing",
        desc: "Copy workspace-scoped share links and flip visibility states in a single click.",
      },
      {
        title: "Project Organization",
        desc: "Keep design assets, signed contracts, and launch decks organized by team folder.",
      },
    ],
    replaces: "Dropbox / Drive",
    Icon: Upload,
    category: "Organize",
  },
  {
    id: "docs",
    demoKey: "docs",
    demoBadge: "Multiplayer Editor · Live Carets",
    title: "Collaborative Docs",
    headline: "The doc editor your whole team will actually use",
    body: "HQ's built-in document editor lets your team write, edit, and publish together in real time. Link tasks, embed decisions, and build a knowledge base connected to work.",
    detailBody:
      "HQ Docs is a full-featured collaborative editor that lives inside your workspace. Write proposals, meeting notes, technical specs, and wikis with real-time multiplayer editing and live collaborator carets.\n\nHighlight text for instant formatting toolbars, leave margin comments in context, and link docs straight to active tasks and channels so specifications never drift from execution.",
    bullets: [
      "Real-time multiplayer editing with live presence carets",
      "Contextual formatting bubble menu and margin comments",
      "Organize team wikis and launch specs in nested folders",
    ],
    features: [
      {
        title: "Real-Time Editing",
        desc: "Multiple team members can edit the same document simultaneously with live presence carets.",
      },
      {
        title: "Inline Embeds",
        desc: "Reference tasks, code blocks, checklists, and media directly inside documents.",
      },
      {
        title: "Margin Comments",
        desc: "Discuss specific paragraphs in the margin without cluttering the main document body.",
      },
      {
        title: "AI Writing Assist",
        desc: "Draft, rewrite, and summarize specs directly inside the editor when you need speed.",
      },
      {
        title: "Folder Hierarchies",
        desc: "Structure architecture guides, launch specs, and playbooks in clean nested folders.",
      },
      {
        title: "Linked Context",
        desc: "Documents stay connected to related channels, tasks, and projects for full traceability.",
      },
    ],
    replaces: "Notion / Confluence",
    Icon: FileText,
    category: "Organize",
  },
  {
    id: "calendar",
    demoKey: "calendar",
    demoBadge: "Team Schedule · Date Notes",
    title: "Calendar",
    headline: "A calendar that sees your full workload",
    body: "HQ's calendar is aware of your tasks, deadlines, and teammates' schedules. Smart scheduling keeps recurring meetings, events, and private date notes in one view.",
    detailBody:
      "HQ Calendar tracks more than standalone invites. Recurring meeting series, scheduled rooms, task deadlines, and private date scratchpads all live together in a unified workspace view.\n\nCreate a scheduled video room from any date cell in one click, color-code meetings and recurring series cleanly, and keep personal notes tied to specific dates without cluttering shared calendars.",
    bullets: [
      "Unified view for meetings, recurring series, and events",
      "Private date scratchpad notes anchored to any calendar day",
      "One-click scheduled video rooms directly from date cells",
    ],
    features: [
      {
        title: "Unified View",
        desc: "See meetings, recurring rooms, and project milestones in one clean workspace calendar.",
      },
      {
        title: "Smart Scheduling",
        desc: "Coordinate across team time zones and schedule instant or upcoming video rooms.",
      },
      {
        title: "Date Scratchpads",
        desc: "Jot down private agenda items or reminders tied directly to any calendar day.",
      },
      {
        title: "Recurring Series",
        desc: "Manage weekly standups, design critiques, and sprint reviews with flexible cadence.",
      },
      {
        title: "Instant Room Links",
        desc: "Every scheduled meeting generates an integrated HQ video room ready to join.",
      },
      {
        title: "Legend Filtering",
        desc: "Filter cleanly between Meetings, Recurring Series, Events, and Date Notes.",
      },
    ],
    replaces: "Google Calendar",
    Icon: Calendar,
    category: "Organize",
  },
  {
    id: "tasks",
    demoKey: "tasks",
    demoBadge: "Kanban Board · Drag & Subtasks",
    title: "Task Management",
    headline: "Track work. Not spreadsheets.",
    body: "Create, assign, and prioritize work right where the conversations happen. Board, list, and insight views let every team work the way they think without adopting a new tool.",
    detailBody:
      "HQ Task Management brings project tracking into the same workspace where your conversations, documents, and files live. Create tasks directly from chat, drag cards across Kanban columns, and break work into inline subtasks.\n\nFilter by assignee, priority, or due date in one click, and keep engineering, design, and operations aligned without maintaining brittle third-party syncs.",
    bullets: [
      "Kanban board, list view, and project insights in one click",
      "Inline subtasks, priority labels, and due-date tracking",
      "Create tasks straight from chat messages with full context",
    ],
    features: [
      {
        title: "Multiple Views",
        desc: "Switch between Kanban board, list view, and insights to manage work your team's way.",
      },
      {
        title: "Inline Subtasks",
        desc: "Break complex deliverables into trackable checklists with live completion progress.",
      },
      {
        title: "Drag & Drop Boards",
        desc: "Move issues smoothly across To Do, In Progress, Review, and Done columns.",
      },
      {
        title: "From Messages",
        desc: "Convert any chat message into a task via /task while preserving conversation context.",
      },
      {
        title: "Quick Filters",
        desc: "Slice boards by My Issues, Urgent & High priority, Due Soon, or Completed.",
      },
      {
        title: "Sprint Insights",
        desc: "Track delivery velocity and review bottlenecks directly from live board activity.",
      },
    ],
    replaces: "Jira / Asana",
    Icon: CheckSquare,
    category: "Manage",
  },
  {
    id: "search",
    demoKey: "search",
    demoBadge: "⌘K Palette · Cross-Module",
    title: "Enterprise Search",
    headline: "Find anything across your entire workspace",
    body: "One search bar reaches every message, doc, file, task, and meeting decision inside HQ. No more asking teammates where something is stored.",
    detailBody:
      "HQ Enterprise Search is a single keyboard-first command bar that reaches across every module in your workspace: tasks, documents, files, channel messages, and meeting records.\n\nPress ⌘K from any screen, filter by module type, and jump directly into the exact board card, spec, or thread you need with strict workspace permission enforcement.",
    bullets: [
      "Instant ⌘K search across all 10 HQ modules at once",
      "Filter results cleanly by Tasks, Docs, Chats, or Files",
      "Permission-respecting results tailored to each member",
    ],
    features: [
      {
        title: "Cross-Module Search",
        desc: "Search across messages, docs, files, tasks, and meetings simultaneously.",
      },
      {
        title: "Keyboard-First ⌘K",
        desc: "Open the command palette from any view and jump straight to results without touching the mouse.",
      },
      {
        title: "Module Filters",
        desc: "Narrow results instantly by Tasks, Docs, Chats, Files, or All Modules.",
      },
      {
        title: "Permission Aware",
        desc: "Members only see channels, docs, and files they are authorized to access.",
      },
      {
        title: "Direct Deep Links",
        desc: "Press Enter on any result to land directly on the target board issue or document.",
      },
      {
        title: "Unified Indexing",
        desc: "New tasks, uploaded files, and published docs become searchable right away.",
      },
    ],
    replaces: null,
    Icon: Search,
    category: "Manage",
  },
  {
    id: "ai",
    demoKey: "ai",
    demoBadge: "Workspace AI · Cited Answers",
    title: "AI Workspace",
    headline: "An AI that knows your business, not just the internet",
    body: "HQ's built-in AI is grounded in your actual work: docs, meeting notes, task history, and decisions. Ask real questions and get answers from what your team knows.",
    detailBody:
      "HQ AI Workspace is an assistant that understands your organization's live context. Unlike generic standalone chatbots, HQ AI works directly inside your workspace alongside your documents, tasks, and channels.\n\nSummarize long threads, extract action items from specifications, create tasks in one click, and draft updates without copying sensitive context into external tools.",
    bullets: [
      "Summarize docs, threads, and specs in one click",
      "Turn extracted action items straight into tracked tasks",
      "Answers grounded strictly in your team's permitted context",
    ],
    features: [
      {
        title: "Contextual Answers",
        desc: "Ask questions about your work and get accurate answers grounded in your docs and channels.",
      },
      {
        title: "AI Drafting",
        desc: "Draft specs, release notes, and updates with context from your active projects.",
      },
      {
        title: "Thread Summaries",
        desc: "Condense long channel discussions into clear decisions and next steps.",
      },
      {
        title: "One-Click Action Items",
        desc: "Convert AI-detected follow-ups straight into assigned board tasks.",
      },
      {
        title: "Permission Isolation",
        desc: "AI responses only draw from spaces and files the asking member can access.",
      },
      {
        title: "Built Into Home & Docs",
        desc: "Invoke Ask AI from the Overview bar or inside your daily workspace flow.",
      },
    ],
    replaces: "ChatGPT",
    Icon: Sparkles,
    category: "Intelligence",
  },
  {
    id: "analytics",
    demoKey: "analytics",
    demoBadge: "Project Insights · Live Velocity",
    title: "Analytics",
    headline: "See where work flows and where it stalls",
    body: "Dashboards built from real work data inside HQ, not manual status surveys. Managers spot blockers and review queues before they slow down delivery.",
    detailBody:
      "HQ Analytics turns live workspace activity into clear operational visibility. Track sprint completion, review bottlenecks, and team throughput directly from real board transitions.\n\nSwitch between current sprint snapshots and 30-day trends, inspect items awaiting review, and export clean CSV reports for leadership check-ins without chasing manual updates.",
    bullets: [
      "Live sprint velocity and workflow status distribution",
      "Switch cleanly between Current Sprint and 30-Day Trends",
      "Export-ready CSV velocity reports in one click",
    ],
    features: [
      {
        title: "Live Dashboards",
        desc: "Real-time visibility into completed issues, active reviews, and open blockers.",
      },
      {
        title: "Project Velocity",
        desc: "Track workflow progress across To Do, In Progress, In Review, and Done.",
      },
      {
        title: "Workload Balance",
        desc: "Monitor team throughput to keep sprints sustainable and balanced.",
      },
      {
        title: "Trend Comparison",
        desc: "Toggle between current sprint activity and 30-day delivery trends.",
      },
      {
        title: "Bottleneck Highlighting",
        desc: "Spot tasks stalling in review before release windows slip.",
      },
      {
        title: "Export Ready",
        desc: "Download clean CSV summaries for stakeholder reviews in seconds.",
      },
    ],
    replaces: null,
    Icon: BarChart2,
    category: "Intelligence",
  },
  {
    id: "org",
    demoKey: "org",
    demoBadge: "Admin Console · Roles & Audit",
    title: "Organization Management",
    headline: "Enterprise control, without the enterprise headache",
    body: "Manage every team, role, custom theme, and permission from one admin panel inside HQ. Subdomains, SSO controls, and audit logs are built in from day one.",
    detailBody:
      "HQ Organization Management gives leadership and IT clear control over workspace identity, access, and security. Launch on your dedicated subdomain, customize every surface and logo, and manage Owner, Admin, and Member roles in one place.\n\nEnforce domain-wide SSO and monitor role, branding, and file-sharing updates through a live, filterable organization audit log.",
    bullets: [
      "Dedicated .hqconnect.xyz subdomain and custom brand theme",
      "Role-based access control across Owner, Admin, and Member",
      "Live organization audit log and domain SSO enforcement",
    ],
    features: [
      {
        title: "SSO Integration",
        desc: "Enforce SAML or OIDC single sign-on across your verified workspace domain.",
      },
      {
        title: "Role-Based Access",
        desc: "Assign Owner, Admin, and Member roles with clear channel and space permissions.",
      },
      {
        title: "Audit Logs",
        desc: "Track role promotions, theme updates, and sharing changes in a live activity log.",
      },
      {
        title: "Theme & Logo Studio",
        desc: "Customize canvas, rail, card, and accent colors alongside your company logos.",
      },
      {
        title: "Dedicated Subdomain",
        desc: "Operate on your own clean <team>.hqconnect.xyz workspace address.",
      },
      {
        title: "Domain Verification",
        desc: "Verify your organization domain to keep member onboarding fast and secure.",
      },
    ],
    replaces: null,
    Icon: Users,
    category: "Intelligence",
  },
];

/** Group services by category for the nav dropdown */
export const SERVICE_CATEGORIES = {
  Collaborate: SERVICES.filter((s) => s.category === "Collaborate"),
  Organize: SERVICES.filter((s) => s.category === "Organize"),
  Manage: SERVICES.filter((s) => s.category === "Manage"),
  Intelligence: SERVICES.filter((s) => s.category === "Intelligence"),
};

export default SERVICES;
