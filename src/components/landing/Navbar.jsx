import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import Logo from "../mockup/Logo";
import { ArrowRight, Menu, X } from "lucide-react";
import SERVICES from "../../data/services";

const smoothEase = [0.16, 1, 0.3, 1];

function PlusIcon({ isOpen }) {
  return (
    <span
      className="inline-flex items-center justify-center w-3.5 h-3.5 ml-1 text-zinc-600 transition-transform duration-200 ease-out origin-center select-none pointer-events-none"
      style={{
        transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
      }}
      aria-hidden="true"
    >
      <svg
        width="12"
        height="12"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="8" y1="2.5" x2="8" y2="13.5" />
        <line x1="2.5" y1="8" x2="13.5" y2="8" />
      </svg>
    </span>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const handlePopState = () => {
      setActiveDropdown(null);
      setMobileOpen(false);
      setMobileExpanded(null);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 32);
          ticking = false;
        });
        ticking = true;
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = useCallback((name) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
  }, []);

  const closeDropdown = useCallback(() => {
    setActiveDropdown(null);
  }, []);

  return (
    <>
      {/* ── Fixed Single-Line Header ─────────────────────── */}
      <header
        ref={navRef}
        className={`fixed top-0 inset-x-0 z-50 flex items-center justify-center pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled ? "pt-2.5" : "pt-4 md:pt-5"
        }`}
      >
        <nav
          className={`pointer-events-auto w-full h-14 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center justify-between ${
            scrolled
              ? "max-w-4xl mx-4 px-5 rounded-xl bg-white/90 backdrop-blur-md border border-zinc-200/90 shadow-[0_8px_28px_-10px_rgba(16,24,40,0.12)]"
              : "max-w-7xl mx-auto px-6 rounded-xl bg-transparent border border-transparent"
          }`}
          style={{ WebkitBackdropFilter: scrolled ? "blur(16px)" : "none" }}
        >
          {/* Logo */}
          <Link
            to="/"
            onClick={closeDropdown}
            className="flex items-center gap-2.5 shrink-0 group"
            aria-label="HQ Connect home"
          >
            <div className="h-7 flex items-center transition-opacity duration-200 group-hover:opacity-80">
              <Logo />
            </div>
          </Link>

          {/* Desktop Single-Line Nav Items (No Pricing per brief) */}
          <div className="hidden lg:flex items-center gap-1">
            <button
              type="button"
              onClick={() => toggleDropdown("Features")}
              className={`inline-flex items-center px-3 py-1.5 text-[14px] font-medium rounded-lg transition-colors duration-150 cursor-pointer ${
                activeDropdown === "Features"
                  ? "bg-zinc-100 text-zinc-950"
                  : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100/70"
              }`}
            >
              <span>Features</span>
              <PlusIcon isOpen={activeDropdown === "Features"} />
            </button>

            <button
              type="button"
              onClick={() => toggleDropdown("Solutions")}
              className={`inline-flex items-center px-3 py-1.5 text-[14px] font-medium rounded-lg transition-colors duration-150 cursor-pointer ${
                activeDropdown === "Solutions"
                  ? "bg-zinc-100 text-zinc-950"
                  : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100/70"
              }`}
            >
              <span>Solutions</span>
              <PlusIcon isOpen={activeDropdown === "Solutions"} />
            </button>

            <a
              href="/#workspace"
              onClick={closeDropdown}
              className="px-3 py-1.5 text-[14px] font-medium text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100/70 transition-colors duration-150 rounded-lg"
            >
              Live Demo
            </a>

            <a
              href="/#features"
              onClick={closeDropdown}
              className="px-3 py-1.5 text-[14px] font-medium text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100/70 transition-colors duration-150 rounded-lg"
            >
              Modules
            </a>
          </div>

          {/* Right Primary CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              to="/onboard"
              onClick={closeDropdown}
              className="inline-flex items-center justify-center whitespace-nowrap px-4 py-2 text-[13.5px] font-medium text-white bg-[#09090B] hover:bg-zinc-800 active:scale-[0.98] transition-all duration-150 rounded-lg shadow-2xs cursor-pointer"
            >
              Start free workspace
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-1.5 text-zinc-800 hover:text-zinc-950 rounded-lg hover:bg-zinc-100 focus:outline-none cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {/* ── Dropdown Backdrop ─────────────────────────────── */}
      <AnimatePresence>
        {activeDropdown && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeDropdown}
            className="fixed inset-0 bg-zinc-950/15 backdrop-blur-xs z-40"
          />
        )}
      </AnimatePresence>

      {/* ── Mega Menus ────────────────────────────────────── */}
      <AnimatePresence>
        {activeDropdown === "Features" && (
          <motion.div
            key="features-dropdown"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: smoothEase }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-[94vw] max-w-5xl bg-white/98 backdrop-blur-xl border border-zinc-200 shadow-card-lg rounded-2xl overflow-hidden"
          >
            <div className="flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-zinc-200/80">
              {/* Left Column: Pillars */}
              <div className="w-full md:w-5/12 p-6 sm:p-7 bg-zinc-50/70 flex flex-col justify-between text-left">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-5">
                    Workspace Pillars
                  </p>

                  <div className="space-y-5">
                    <Link
                      to="/services/communication"
                      onClick={closeDropdown}
                      className="group block"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-semibold text-zinc-900 group-hover:text-[#E84C24] transition-colors duration-150">
                          Unified Collaboration
                        </h4>
                        <ArrowRight
                          size={14}
                          className="text-zinc-400 group-hover:text-[#E84C24] group-hover:translate-x-1 transition-all duration-150"
                        />
                      </div>
                      <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                        Persistent channels, direct messages, HD video rooms, and multiplayer docs in one flow.
                      </p>
                    </Link>

                    <Link
                      to="/services/tasks"
                      onClick={closeDropdown}
                      className="group block"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-semibold text-zinc-900 group-hover:text-[#E84C24] transition-colors duration-150">
                          Operations &amp; Execution
                        </h4>
                        <ArrowRight
                          size={14}
                          className="text-zinc-400 group-hover:text-[#E84C24] group-hover:translate-x-1 transition-all duration-150"
                        />
                      </div>
                      <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                        Kanban boards, inline subtasks, cloud file sharing, and unified team calendars.
                      </p>
                    </Link>

                    <Link
                      to="/services/ai"
                      onClick={closeDropdown}
                      className="group block"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-semibold text-zinc-900 group-hover:text-[#E84C24] transition-colors duration-150">
                          AI Intelligence &amp; Control
                        </h4>
                        <ArrowRight
                          size={14}
                          className="text-zinc-400 group-hover:text-[#E84C24] group-hover:translate-x-1 transition-all duration-150"
                        />
                      </div>
                      <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                        Instant cross-module search, contextual AI summaries, analytics, and audit logs.
                      </p>
                    </Link>
                  </div>
                </div>

                <div className="pt-5 border-t border-zinc-200/80 mt-6">
                  <span className="text-xs text-zinc-500">
                    HQ Connect is <strong>one unified product</strong> with every capability built in natively.
                  </span>
                </div>
              </div>

              {/* Right Column: All 10 Services */}
              <div className="w-full md:w-7/12 p-6 sm:p-7 flex flex-col justify-between text-left">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-4">
                    All Workspace Modules
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {SERVICES.map((s) => {
                      const Icon = s.Icon;
                      return (
                        <Link
                          key={s.id}
                          to={`/services/${s.id}`}
                          onClick={closeDropdown}
                          className="group flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-100/80 transition-colors duration-150"
                        >
                          <div className="w-8 h-8 rounded-lg bg-zinc-100 group-hover:bg-orange-50 flex items-center justify-center shrink-0 transition-colors duration-150 text-zinc-700 group-hover:text-[#E84C24]">
                            <Icon size={15} strokeWidth={1.85} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[13.5px] font-medium text-zinc-800 group-hover:text-zinc-950 truncate">
                              {s.title}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-5 border-t border-zinc-200/80 mt-5">
                  <a
                    href="/#features"
                    onClick={closeDropdown}
                    className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-zinc-100 hover:bg-zinc-200/80 text-xs font-semibold text-zinc-900 transition-colors duration-150"
                  >
                    <span>Explore all modules on page</span>
                    <ArrowRight size={13} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeDropdown === "Solutions" && (
          <motion.div
            key="solutions-dropdown"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: smoothEase }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-[94vw] max-w-5xl bg-white/98 backdrop-blur-xl border border-zinc-200 shadow-card-lg rounded-2xl p-6 sm:p-7 overflow-hidden text-left"
          >
            <div className="flex items-center justify-between mb-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Built for every stage
              </p>
              <span className="text-xs text-zinc-400">Provision your workspace in 60 seconds</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                to="/onboard"
                onClick={closeDropdown}
                className="group rounded-xl border border-zinc-200/90 bg-zinc-50/50 p-5 hover:bg-white hover:border-zinc-300 hover:shadow-card transition-all duration-150 block"
              >
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold bg-orange-50 text-[#E84C24] border border-orange-200/70 mb-3">
                  For Startups
                </span>
                <h4 className="text-[15px] font-semibold text-zinc-900">
                  Zero tool sprawl
                </h4>
                <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed">
                  Skip stitching together Slack, Zoom, Notion, and Jira. Launch one workspace on your own subdomain.
                </p>
                <div className="mt-4 pt-3 border-t border-zinc-200/80 flex items-center justify-between text-xs font-medium text-zinc-900">
                  <span>Launch startup workspace</span>
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform text-[#E84C24]" />
                </div>
              </Link>

              <Link
                to="/services/tasks"
                onClick={closeDropdown}
                className="group rounded-xl border border-zinc-200/90 bg-zinc-50/50 p-5 hover:bg-white hover:border-zinc-300 hover:shadow-card transition-all duration-150 block"
              >
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold bg-zinc-200/70 text-zinc-800 mb-3">
                  For Scale-ups
                </span>
                <h4 className="text-[15px] font-semibold text-zinc-900">
                  Cross-team velocity
                </h4>
                <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed">
                  Keep engineering, product, and ops aligned with slash-command task creation and live sprint insights.
                </p>
                <div className="mt-4 pt-3 border-t border-zinc-200/80 flex items-center justify-between text-xs font-medium text-zinc-900">
                  <span>See execution boards</span>
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform text-[#E84C24]" />
                </div>
              </Link>

              <Link
                to="/services/meetings"
                onClick={closeDropdown}
                className="group rounded-xl border border-zinc-200/90 bg-zinc-50/50 p-5 hover:bg-white hover:border-zinc-300 hover:shadow-card transition-all duration-150 block"
              >
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold bg-zinc-200/70 text-zinc-800 mb-3">
                  For Remote Teams
                </span>
                <h4 className="text-[15px] font-semibold text-zinc-900">
                  Context-first collaboration
                </h4>
                <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed">
                  Jump from a channel thread into a recorded HD video room or real-time collaborative doc without external links.
                </p>
                <div className="mt-4 pt-3 border-t border-zinc-200/80 flex items-center justify-between text-xs font-medium text-zinc-900">
                  <span>Explore video rooms</span>
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform text-[#E84C24]" />
                </div>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Mobile Navigation Drawer ──────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.2, ease: smoothEase }}
            className="lg:hidden fixed inset-x-4 top-20 z-50 bg-white/98 backdrop-blur-xl border border-zinc-200 rounded-2xl shadow-card-lg p-5 max-h-[80vh] overflow-y-auto text-left"
          >
            <div className="flex flex-col gap-3">
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileExpanded((prev) =>
                      prev === "features" ? null : "features"
                    )
                  }
                  className="flex items-center justify-between w-full py-2 text-[15px] font-semibold text-zinc-900"
                >
                  <span>Features</span>
                  <PlusIcon isOpen={mobileExpanded === "features"} />
                </button>
                {mobileExpanded === "features" && (
                  <div className="pl-2 pt-1.5 grid grid-cols-1 gap-1.5">
                    {SERVICES.map((s) => {
                      const Icon = s.Icon;
                      return (
                        <Link
                          key={s.id}
                          to={`/services/${s.id}`}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-2.5 py-1.5 px-2 rounded-lg text-sm text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                        >
                          <Icon size={15} className="text-[#E84C24]" />
                          <span>{s.title}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileExpanded((prev) =>
                      prev === "solutions" ? null : "solutions"
                    )
                  }
                  className="flex items-center justify-between w-full py-2 text-[15px] font-semibold text-zinc-900"
                >
                  <span>Solutions</span>
                  <PlusIcon isOpen={mobileExpanded === "solutions"} />
                </button>
                {mobileExpanded === "solutions" && (
                  <div className="pl-2 pt-1.5 flex flex-col gap-2">
                    <Link
                      to="/onboard"
                      onClick={() => setMobileOpen(false)}
                      className="text-sm text-zinc-600 py-1"
                    >
                      For Startups
                    </Link>
                    <Link
                      to="/services/tasks"
                      onClick={() => setMobileOpen(false)}
                      className="text-sm text-zinc-600 py-1"
                    >
                      For Scale-ups
                    </Link>
                    <Link
                      to="/services/meetings"
                      onClick={() => setMobileOpen(false)}
                      className="text-sm text-zinc-600 py-1"
                    >
                      For Remote Teams
                    </Link>
                  </div>
                )}
              </div>

              <a
                href="/#workspace"
                onClick={() => setMobileOpen(false)}
                className="py-2 text-[15px] font-semibold text-zinc-900"
              >
                Live Demo
              </a>

              <a
                href="/#features"
                onClick={() => setMobileOpen(false)}
                className="py-2 text-[15px] font-semibold text-zinc-900"
              >
                Modules
              </a>

              <div className="pt-3 border-t border-zinc-200">
                <Link
                  to="/onboard"
                  onClick={() => setMobileOpen(false)}
                  className="w-full flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#09090B] hover:bg-zinc-800 rounded-lg shadow-2xs"
                >
                  Start free workspace
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
