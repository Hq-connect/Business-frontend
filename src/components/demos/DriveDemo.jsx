import {
  Check,
  ChevronRight,
  Folder,
  Globe,
  LayoutGrid,
  Link2,
  List,
  Lock,
  Upload,
} from "lucide-react";
import AnimatedCursor from "./AnimatedCursor";
import { useDemoTimeline } from "./useDemoTimeline";

const FILES = [
  {
    id: "deck",
    name: "Q4-product-roadmap.key",
    ext: "KEY",
    extBg: "bg-amber-50 text-amber-700 border-amber-200",
    shared: true,
    size: "14.2 MB",
    date: "2d ago",
    owner: "Sarah",
    initials: "SC",
    avatarBg: "bg-zinc-900",
  },
  {
    id: "design",
    name: "workspace-shell-v4.png",
    ext: "PNG",
    extBg: "bg-orange-50 text-[#E84C24] border-orange-200",
    shared: true,
    size: "4.8 MB",
    date: "3d ago",
    owner: "Nina",
    initials: "NP",
    avatarBg: "bg-purple-600",
  },
  {
    id: "contract",
    name: "northstar-msa-signed.pdf",
    ext: "PDF",
    extBg: "bg-rose-50 text-rose-600 border-rose-200",
    shared: false,
    size: "1.9 MB",
    date: "5d ago",
    owner: "James",
    initials: "JM",
    avatarBg: "bg-sky-600",
  },
  {
    id: "metrics",
    name: "team-usage-export.csv",
    ext: "CSV",
    extBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
    shared: false,
    size: "840 KB",
    date: "1w ago",
    owner: "Elena",
    initials: "ER",
    avatarBg: "bg-emerald-700",
  },
  {
    id: "brand",
    name: "security-whitepaper.pdf",
    ext: "PDF",
    extBg: "bg-rose-50 text-rose-600 border-rose-200",
    shared: true,
    size: "3.1 MB",
    date: "2w ago",
    owner: "Alex",
    initials: "AK",
    avatarBg: "bg-[#E84C24]",
  },
];

const INITIAL_STATE = {
  hoveredRow: null,
  contractShared: false,
  copiedToast: false,
  viewMode: "list", // 'list' | 'grid'
  cursor: { x: 200, y: 120, visible: false },
};

const REDUCED_STATE = {
  hoveredRow: "contract",
  contractShared: true,
  copiedToast: false,
  viewMode: "list",
};

const STEPS = [
  { at: 350, cursor: { x: 210, y: 130, visible: true } },
  {
    at: 1000,
    cursor: { target: "file-row-contract", anchorX: 0.48, anchorY: 0.5 },
    patch: { hoveredRow: "contract" },
  },
  {
    at: 1900,
    cursor: { target: "file-share-contract", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 2650,
    cursor: {
      target: "file-share-contract",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { contractShared: true, copiedToast: true },
  },
  {
    at: 4300,
    cursor: { target: "drive-grid-toggle", anchorX: 0.5, anchorY: 0.5 },
    patch: { copiedToast: false, hoveredRow: null },
  },
  {
    at: 5150,
    cursor: {
      target: "drive-grid-toggle",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { viewMode: "grid" },
  },
  {
    at: 8100,
    cursor: { x: 340, y: 270, visible: false },
  },
];

export default function DriveDemo({ active = true, compact = false, onCycleComplete }) {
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
      data-resetting={resetting ? "true" : "false"}
      className={`hq-demo-scene relative flex flex-col bg-white ${
        compact ? "h-[372px]" : "h-full"
      } ${paused ? "hq-demo-paused" : ""}`}
    >
      {/* Drive Header (matches service-frontend DriveHeader.jsx + screenshot layout) */}
      <div className="flex h-11 shrink-0 items-center justify-between border-b border-zinc-200/80 px-3.5">
        <div className="flex items-center gap-1.5 text-[12px] min-w-0">
          <Folder size={14} className="shrink-0 text-zinc-400" />
          <span className="text-zinc-500">Files</span>
          <ChevronRight size={12} className="shrink-0 text-zinc-300" />
          <span className="truncate font-semibold text-zinc-900">Q4 Launch</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Segmented List / Grid Switcher */}
          <div className="flex items-center rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 text-[10.5px] font-medium">
            <span
              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 transition-colors ${
                state.viewMode === "list"
                  ? "bg-white text-zinc-900 shadow-2xs"
                  : "text-zinc-500"
              }`}
            >
              <List size={11} />
              List
            </span>
            <button
              type="button"
              data-demo-target="drive-grid-toggle"
              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 transition-colors ${
                state.viewMode === "grid"
                  ? "bg-white text-zinc-900 shadow-2xs"
                  : "text-zinc-500"
              }`}
            >
              <LayoutGrid size={11} />
              Grid
            </button>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1 rounded-md bg-zinc-900 px-2 py-1 text-[10.5px] font-medium text-white">
            <Upload size={10.5} />
            Upload
          </span>
        </div>
      </div>

      {/* Floating Link Copied Feedback Pill */}
      {state.copiedToast && (
        <div className="hq-pop absolute top-12 right-4 z-30 inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-2.5 py-1 text-[10.5px] font-medium text-white shadow-lg">
          <Check size={11} className="text-emerald-400" />
          Shareable link copied
        </div>
      )}

      {/* View 1: List Table (matches screenshot & FileListTable.jsx) */}
      {state.viewMode === "list" ? (
        <div className="flex-1 overflow-hidden px-3 py-2">
          <div className="grid grid-cols-12 border-b border-zinc-100 px-2 pb-1.5 text-left text-[10px] font-medium text-zinc-400">
            <span className="col-span-6">Name</span>
            <span className="col-span-2 text-center">Access</span>
            <span className="col-span-2">Date</span>
            <span className="col-span-2 text-right">Owner</span>
          </div>

          <div className="mt-1 divide-y divide-zinc-100/80">
            {FILES.map((file) => {
              const isShared =
                file.id === "contract" ? state.contractShared : file.shared;
              const isHovered = state.hoveredRow === file.id;

              return (
                <div
                  key={file.id}
                  data-demo-target={
                    file.id === "contract" ? "file-row-contract" : undefined
                  }
                  className={`grid grid-cols-12 items-center rounded-lg px-2 py-2 text-left transition-colors ${
                    isHovered ? "bg-zinc-100/90" : "bg-white"
                  }`}
                >
                  <div className="col-span-6 flex items-center gap-2 min-w-0 pr-2">
                    <span
                      className={`inline-flex h-5 w-7 shrink-0 items-center justify-center rounded border font-mono text-[8.5px] font-bold ${file.extBg}`}
                    >
                      {file.ext}
                    </span>
                    <span className="truncate text-[12px] font-medium text-zinc-900">
                      {file.name}
                    </span>
                  </div>

                  <div className="col-span-2 flex justify-center">
                    <button
                      type="button"
                      data-demo-target={
                        file.id === "contract" ? "file-share-contract" : undefined
                      }
                      className={`inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9.5px] font-medium transition-all ${
                        isShared
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-zinc-100 text-zinc-500"
                      }`}
                    >
                      {isShared ? <Link2 size={10} /> : <Lock size={9.5} />}
                      <span className="hidden sm:inline">
                        {isShared ? "Shared" : "Private"}
                      </span>
                    </button>
                  </div>

                  <div className="col-span-2 font-mono text-[10.5px] text-zinc-400">
                    {file.date}
                  </div>

                  <div className="col-span-2 flex items-center justify-end gap-1.5">
                    <span
                      className={`inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full text-[8px] font-semibold text-white ${file.avatarBg}`}
                    >
                      {file.initials}
                    </span>
                    <span className="hidden sm:inline truncate text-[11px] text-zinc-600">
                      {file.owner}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* View 2: Grid Cards (matches FileCard.jsx) */
        <div className="hq-arrive grid flex-1 grid-cols-2 sm:grid-cols-3 gap-2.5 overflow-hidden bg-zinc-50/40 p-3">
          {FILES.slice(0, 6).map((file) => {
            const isShared =
              file.id === "contract" ? state.contractShared : file.shared;
            return (
              <div
                key={file.id}
                className="flex flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-2.5 text-left shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-6 px-1.5 items-center justify-center rounded border font-mono text-[9px] font-bold ${file.extBg}`}
                  >
                    {file.ext}
                  </span>
                  {isShared ? (
                    <Globe size={11} className="text-emerald-600" />
                  ) : (
                    <Lock size={11} className="text-zinc-400" />
                  )}
                </div>
                <div className="mt-3">
                  <p className="truncate text-[11.5px] font-semibold text-zinc-900">
                    {file.name}
                  </p>
                  <p className="mt-0.5 font-mono text-[9.5px] text-zinc-400">
                    {file.size} · {file.date}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <AnimatedCursor name="Nina" color="#9333EA" cursor={cursor} />
    </div>
  );
}

