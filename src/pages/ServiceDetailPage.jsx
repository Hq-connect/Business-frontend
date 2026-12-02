import { useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  CheckSquare,
  FileText,
  Folder,
  MessageSquare,
  Search,
  Sparkles,
  BarChart2,
  Users,
  Video,
} from "lucide-react";
import SERVICES from "../data/services";
import Logo from "../components/mockup/Logo";
import { SERVICE_DEMO_MAP } from "../components/demos";

const ease = [0.16, 1, 0.3, 1];

const RAIL_MODULES = [
  { id: "tasks", label: "Tasks", Icon: CheckSquare },
  { id: "docs", label: "Docs", Icon: FileText },
  { id: "filesharing", label: "Files", Icon: Folder },
  { id: "meetings", label: "Meets", Icon: Video },
  { id: "calendar", label: "Calendar", Icon: Calendar },
  { id: "ai", label: "Ask AI", Icon: Sparkles },
  { id: "communication", label: "Chats", Icon: MessageSquare },
  { id: "search", label: "Search", Icon: Search },
  { id: "analytics", label: "Insights", Icon: BarChart2 },
  { id: "org", label: "Admin", Icon: Users },
];

export default function ServiceDetailPage() {
  const { serviceId } = useParams();
  const reduce = useReducedMotion();
  const service = SERVICES.find((s) => s.id === serviceId);

  useEffect(() => {
    if (window.lenis) {
      window.lenis.scrollTo(0, { immediate: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [serviceId]);

  if (!service) {
    return <Navigate to="/" replace />;
  }

  const currentIndex = SERVICES.findIndex((s) => s.id === serviceId);
  const prevService = currentIndex > 0 ? SERVICES[currentIndex - 1] : null;
  const nextService =
    currentIndex < SERVICES.length - 1 ? SERVICES[currentIndex + 1] : null;

  const {
    Icon,
    title,
    headline,
    detailBody,
    bullets,
    features,
    replaces,
    demoKey,
    demoBadge,
  } = service;

  const paragraphs = detailBody.split("\n\n");
  const leadParagraph = paragraphs[0] || "";
  const secondaryParagraph = paragraphs.slice(1).join(" ");

  const DemoComponent =
    SERVICE_DEMO_MAP[demoKey] || SERVICE_DEMO_MAP.communication;

  const fadeUp = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease },
        };

  const fadeInView = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.55, delay, ease },
        };

  return (
    <div className="bg-white text-zinc-950">
      {/* Hero Header + Full-Width Live Workspace Stage */}
      <section className="pt-28 pb-20 md:pt-34 md:pb-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <motion.div
            {...fadeUp(0)}
            className="flex items-center gap-2 mb-6 text-sm"
          >
            <Link
              to="/"
              className="text-zinc-400 hover:text-zinc-900 transition-colors"
            >
              Home
            </Link>
            <span className="text-zinc-300">/</span>
            <Link
              to="/#features"
              className="text-zinc-400 hover:text-zinc-900 transition-colors"
            >
              Modules
            </Link>
            <span className="text-zinc-300">/</span>
            <span className="font-medium text-zinc-700">{title}</span>
          </motion.div>

          {/* Vertical Left-Aligned Header Stack */}
          <div className="max-w-3xl flex flex-col gap-5 text-left">
            <motion.div
              {...fadeUp(0.05)}
              className="flex flex-wrap items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl border border-zinc-200/90 bg-zinc-50 flex items-center justify-center text-[#DC2626] shadow-2xs">
                <Icon size={19} strokeWidth={1.85} />
              </div>
              <span className="text-sm font-semibold text-zinc-900">
                {title}
              </span>
              {replaces && (
                <span className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-600">
                  Replaces {replaces}
                </span>
              )}
            </motion.div>

            <motion.h1
              {...fadeUp(0.1)}
              className="text-3xl sm:text-5xl lg:text-[48px] font-bold tracking-[-0.035em] text-zinc-950 leading-[1.08]"
            >
              {headline}
            </motion.h1>

            <motion.p
              {...fadeUp(0.14)}
              className="text-base sm:text-[17px] text-zinc-500 leading-relaxed max-w-2xl"
            >
              {leadParagraph}
            </motion.p>

            {bullets && bullets.length > 0 && (
              <motion.ul
                {...fadeUp(0.18)}
                className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1"
              >
                {bullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-[13.5px] font-medium text-zinc-700"
                  >
                    <CheckCircle2
                      size={15}
                      strokeWidth={2.25}
                      className="shrink-0 text-emerald-600"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </motion.ul>
            )}

            <motion.div
              {...fadeUp(0.22)}
              className="pt-2 flex flex-wrap items-center gap-3"
            >
              <Link
                to="/onboard"
                className="inline-flex items-center justify-center whitespace-nowrap px-6 py-3 text-sm font-semibold text-white bg-[#09090B] hover:bg-zinc-800 active:scale-[0.98] transition-all duration-150 rounded-lg shadow-sm cursor-pointer"
              >
                Start free workspace
              </Link>
              <Link
                to="/#features"
                className="group inline-flex items-center justify-center whitespace-nowrap gap-2 px-5 py-3 text-sm font-medium text-zinc-700 bg-white hover:bg-zinc-50 hover:text-zinc-950 border border-zinc-200/90 active:scale-[0.98] transition-all duration-150 rounded-lg"
              >
                <span>Explore all modules</span>
                <ArrowRight
                  size={14}
                  strokeWidth={2}
                  className="text-zinc-400 group-hover:text-[#DC2626] group-hover:translate-x-0.5 transition-all duration-150"
                />
              </Link>
            </motion.div>
          </div>

          {/* Full-Width HQ Connect Workspace Stage */}
          <motion.div
            {...fadeUp(0.24)}
            className="mt-10 sm:mt-12 w-full overflow-hidden rounded-2xl border border-zinc-200/95 bg-white shadow-card-lg ring-1 ring-zinc-950/[0.04]"
          >
            <div className="flex h-[500px] sm:h-[560px] lg:h-[600px]">
              {/* Signature #0A0A0A Primary Icon Rail */}
              <aside className="hidden md:flex w-[58px] shrink-0 flex-col items-center justify-between bg-[#0A0A0A] py-3.5 text-[#8E8E93]">
                <div className="flex w-full flex-col items-center">
                  <Link
                    to="/"
                    aria-label="HQ Connect home"
                    className="mb-3 flex h-8 w-8 items-center justify-center"
                  >
                    <Logo iconOnly allWhite className="h-5 w-5" />
                  </Link>

                  <div className="flex w-full flex-col items-center gap-1">
                    {RAIL_MODULES.map((mod) => {
                      const RailIcon = mod.Icon;
                      const isActive = mod.id === service.id;
                      return (
                        <Link
                          key={mod.id}
                          to={`/services/${mod.id}`}
                          className={`relative flex w-[48px] flex-col items-center justify-center gap-1 rounded-xl py-1.5 transition-colors ${
                            isActive
                              ? "bg-[#1E1E22] text-white"
                              : "text-[#8E8E93] hover:bg-white/[0.06] hover:text-zinc-200"
                          }`}
                        >
                          {isActive && (
                            <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#DC2626]" />
                          )}
                          <RailIcon
                            size={14.5}
                            strokeWidth={isActive ? 2.1 : 1.75}
                          />
                          <span
                            className={`text-[8.5px] leading-none ${
                              isActive
                                ? "font-semibold text-white"
                                : "font-medium"
                            }`}
                          >
                            {mod.label}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </aside>

              {/* Right Full-Width Demo Window */}
              <div className="flex min-w-0 flex-1 flex-col bg-white">
                <div className="flex h-11 shrink-0 items-center justify-between border-b border-zinc-200/80 bg-[#FAFAFA] px-4">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                    </div>
                    <span className="hidden sm:inline text-[12px] text-zinc-500 ml-1">
                      Hq Connect /
                    </span>
                    <span className="truncate text-[12.5px] font-bold text-zinc-950">
                      {title}
                    </span>
                    <span className="hidden sm:inline-block ml-1 truncate rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-600">
                      {demoBadge || title}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-emerald-700 shrink-0">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Live Interactive Demo
                  </span>
                </div>

                <div className="relative flex-1 min-h-0 bg-white overflow-hidden">
                  <DemoComponent key={service.id} active />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Module Capabilities Architectural Grid */}
      <section className="py-20 sm:py-28 border-t border-zinc-200/80 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeInView(0)}
            className="max-w-2xl mb-12 sm:mb-16 text-left"
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-950 leading-[1.12]">
              Everything built into{" "}
              <span className="text-zinc-400">{title}</span>
            </h2>
            <p className="mt-3.5 text-base text-zinc-500 leading-relaxed">
              {secondaryParagraph ||
                "Built natively into HQ Connect, connected to your team's shared permissions and global search."}
            </p>
          </motion.div>

          <div className="rounded-2xl border border-zinc-200/90 bg-white overflow-hidden shadow-card grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                {...fadeInView(i * 0.04)}
                className="group relative flex flex-col gap-2.5 p-7 sm:p-8 text-left border-b border-zinc-200/80 last:border-b-0 md:[&:nth-last-child(-n+2)]:border-b-0 lg:[&:nth-child(-n+3)]:border-b lg:[&:nth-child(n+4)]:border-b-0 md:odd:border-r lg:odd:border-r-0 lg:border-r lg:[&:nth-child(3n)]:border-r-0 transition-colors hover:bg-zinc-50/50"
              >
                <span className="pointer-events-none absolute left-0 top-8 h-5 w-[3px] rounded-r-full bg-zinc-200 group-hover:bg-[#DC2626] group-hover:h-8 transition-all duration-200" />
                <span className="font-mono text-[10px] font-semibold text-zinc-400">
                  0{i + 1}
                </span>
                <h3 className="text-[15.5px] font-bold tracking-tight text-zinc-950">
                  {feature.title}
                </h3>
                <p className="text-[13.5px] text-zinc-500 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Conversion Banner */}
      <section className="py-20 sm:py-24 bg-white border-t border-zinc-200/80">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.h2
            {...fadeInView(0)}
            className="text-3xl md:text-4xl font-bold tracking-[-0.03em] text-zinc-950 mb-4"
          >
            Ready to launch {title} with your team?
          </motion.h2>
          <motion.p
            {...fadeInView(0.05)}
            className="text-base text-zinc-500 mb-8 leading-relaxed"
          >
            Deploy your dedicated workspace in 60 seconds with all 10 modules
            connected out of the box.
          </motion.p>
          <motion.div
            {...fadeInView(0.1)}
            className="flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <Link
              to="/onboard"
              className="inline-flex items-center justify-center whitespace-nowrap px-6 py-3 text-sm font-semibold text-white bg-[#09090B] hover:bg-zinc-800 active:scale-[0.98] transition-all duration-150 rounded-lg shadow-sm cursor-pointer"
            >
              Start free workspace
            </Link>
            <Link
              to="/#features"
              className="group inline-flex items-center justify-center whitespace-nowrap gap-2 px-5 py-3 text-sm font-medium text-zinc-700 bg-white hover:bg-zinc-50 hover:text-zinc-950 border border-zinc-200/90 active:scale-[0.98] transition-all duration-150 rounded-lg"
            >
              <span>Explore all modules</span>
              <ArrowRight
                size={14}
                strokeWidth={2}
                className="text-zinc-400 group-hover:text-[#DC2626] group-hover:translate-x-0.5 transition-all duration-150"
              />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Prev / Next Module Switcher */}
      <section className="border-t border-zinc-200/80 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200/80">
            {prevService ? (
              <Link
                to={`/services/${prevService.id}`}
                className="group flex items-center gap-4 py-8 sm:pr-8 hover:bg-zinc-50/60 transition-colors text-left"
              >
                <ArrowLeft
                  size={16}
                  strokeWidth={2}
                  className="text-zinc-400 group-hover:text-[#DC2626] group-hover:-translate-x-1 transition-all duration-200 shrink-0"
                />
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200/90 bg-white text-zinc-700 group-hover:border-zinc-300 group-hover:text-zinc-950 transition-colors">
                  <prevService.Icon size={17} strokeWidth={1.85} />
                </span>
                <div>
                  <p className="text-[11px] font-medium text-zinc-400 mb-0.5">
                    Previous module
                  </p>
                  <p className="text-base font-semibold text-zinc-800 group-hover:text-zinc-950 transition-colors">
                    {prevService.title}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextService ? (
              <Link
                to={`/services/${nextService.id}`}
                className="group flex items-center justify-end gap-4 py-8 sm:pl-8 hover:bg-zinc-50/60 transition-colors text-right"
              >
                <div>
                  <p className="text-[11px] font-medium text-zinc-400 mb-0.5">
                    Next module
                  </p>
                  <p className="text-base font-semibold text-zinc-800 group-hover:text-zinc-950 transition-colors">
                    {nextService.title}
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200/90 bg-white text-zinc-700 group-hover:border-zinc-300 group-hover:text-zinc-950 transition-colors">
                  <nextService.Icon size={17} strokeWidth={1.85} />
                </span>
                <ArrowRight
                  size={16}
                  strokeWidth={2}
                  className="text-zinc-400 group-hover:text-[#DC2626] group-hover:translate-x-1 transition-all duration-200 shrink-0"
                />
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
