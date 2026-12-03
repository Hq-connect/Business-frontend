import { Link } from "react-router-dom";
import Logo from "../mockup/Logo";

const CORE_MODULE_LINKS = [
  { label: "Team Chat", to: "/services/communication" },
  { label: "Video Meets", to: "/services/meetings" },
  { label: "Collaborative Docs", to: "/services/docs" },
  { label: "Tasks & Boards", to: "/services/tasks" },
  { label: "Cloud Files", to: "/services/filesharing" },
  { label: "Calendar", to: "/services/calendar" },
];

const INTELLIGENCE_LINKS = [
  { label: "AI Workspace", to: "/services/ai" },
  { label: "Enterprise Search", to: "/services/search" },
  { label: "Analytics", to: "/services/analytics" },
  { label: "Organization Admin", to: "/services/org" },
];

const WORKSPACE_LINKS = [
  { label: "Live Demo", to: "/#workspace" },
  { label: "All Modules", to: "/#features" },
  { label: "Brand & Control", to: "/#spotlight" },
  { label: "Capabilities", to: "/#capabilities" },
  { label: "Start free workspace", to: "/onboard" },
];

export default function Footer() {
  return (
    <footer className="relative bg-white border-t border-zinc-200/80 pt-16 sm:pt-20 pb-0 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 pb-16 sm:pb-24">
          {/* Left: Brand Identity */}
          <div className="flex flex-col gap-4 max-w-xs text-left">
            <Link
              to="/"
              className="h-8 w-fit flex items-center"
              aria-label="HQ Connect home"
            >
              <Logo decorative />
            </Link>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Unified workspace for modern product teams.
            </p>
            <div className="text-xs text-zinc-500 leading-relaxed space-y-0.5 pt-1">
              <p>Copyright © {new Date().getFullYear()} HQ Connect Labs</p>
              <p>All rights reserved</p>
            </div>
          </div>

          {/* Right: Working Navigation Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 sm:gap-16 text-sm text-left w-full lg:w-auto">
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold text-zinc-950 mb-1">
                Core Modules
              </p>
              {CORE_MODULE_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-zinc-500 hover:text-zinc-950 transition-colors duration-150"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold text-zinc-950 mb-1">
                Intelligence &amp; Admin
              </p>
              {INTELLIGENCE_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-zinc-500 hover:text-zinc-950 transition-colors duration-150"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-3 col-span-2 sm:col-span-1">
              <p className="text-xs font-semibold text-zinc-950 mb-1">
                Workspace
              </p>
              {WORKSPACE_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-zinc-500 hover:text-zinc-950 transition-colors duration-150"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Monumental Brand Watermark */}
      <div
        aria-hidden="true"
        className="w-full select-none pointer-events-none overflow-hidden flex justify-center items-end leading-none pb-4 sm:pb-8 pt-4"
      >
        <p className="font-extrabold uppercase tracking-tighter text-[14vw] sm:text-[15vw] xl:text-[16vw] leading-[0.8] whitespace-nowrap bg-gradient-to-b from-zinc-300/85 via-zinc-200/55 to-zinc-100/10 bg-clip-text text-transparent translate-y-0">
          HQ CONNECT
        </p>
      </div>
    </footer>
  );
}
