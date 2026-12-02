import { Globe, Lock, ShieldCheck } from "lucide-react";
import AnimatedCursor from "./AnimatedCursor";
import { useDemoTimeline } from "./useDemoTimeline";

const INITIAL_STATE = {
  alexAdmin: false,
  ssoEnforced: false,
  cursor: { x: 200, y: 120, visible: false },
};

const REDUCED_STATE = {
  alexAdmin: true,
  ssoEnforced: true,
};

const STEPS = [
  { at: 300, cursor: { x: 200, y: 110, visible: true } },
  {
    at: 950,
    cursor: { target: "org-alex-role", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 1700,
    cursor: {
      target: "org-alex-role",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { alexAdmin: true },
  },
  {
    at: 3300,
    cursor: { target: "org-sso-switch", anchorX: 0.5, anchorY: 0.5 },
  },
  {
    at: 4100,
    cursor: {
      target: "org-sso-switch",
      anchorX: 0.5,
      anchorY: 0.5,
      pressed: true,
    },
    patch: { ssoEnforced: true },
  },
  {
    at: 8100,
    cursor: { x: 420, y: 290, visible: false },
  },
];

export default function OrgAdminDemo({
  active = true,
  compact = false,
  onCycleComplete,
}) {
  const { containerRef, cursor, state, resetting, paused } = useDemoTimeline({
    steps: STEPS,
    initialState: INITIAL_STATE,
    reducedMotionState: REDUCED_STATE,
    loopMs: 9100,
    active,
    onCycleComplete,
  });

  const auditEvents = [
    ...(state.ssoEnforced
      ? [
          {
            action: "security.sso_enforced",
            detail: "SAML/OIDC required for northstar.hqconnect.xyz",
            time: "Just now",
          },
        ]
      : []),
    ...(state.alexAdmin
      ? [
          {
            action: "member.role_changed",
            detail: "Alex Kumar promoted from Member to Admin",
            time: state.ssoEnforced ? "3s ago" : "Just now",
          },
        ]
      : []),
    {
      action: "branding.theme_updated",
      detail: "Workspace logos & palette published",
      time: "2m ago",
    },
  ];

  return (
    <div
      ref={containerRef}
      data-resetting={resetting ? "true" : "false"}
      className={`hq-demo-scene relative flex flex-col justify-between bg-white text-left ${
        compact ? "h-[372px]" : "h-full"
      } ${paused ? "hq-demo-paused" : ""}`}
    >
      {/* Top Organization Header */}
      <div className="flex h-11 shrink-0 items-center justify-between border-b border-zinc-200/80 px-4">
        <div className="flex items-center gap-2 min-w-0">
          <Globe size={13.5} className="shrink-0 text-emerald-600" />
          <span className="truncate font-mono text-[11.5px] font-semibold text-zinc-900">
            northstar.hqconnect.xyz
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-[#ECFDF5] px-2 py-0.2 text-[9.5px] font-semibold text-emerald-700">
            Verified
          </span>
        </div>

        {/* Domain SSO Toggle */}
        <button
          type="button"
          data-demo-target="org-sso-switch"
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[10.5px] font-semibold text-zinc-800 shrink-0"
        >
          <Lock
            size={11}
            className={state.ssoEnforced ? "text-emerald-600" : "text-zinc-400"}
          />
          <span>Domain SSO</span>
          <span
            className={`inline-flex h-4 w-7 items-center rounded-full p-0.5 transition-colors ${
              state.ssoEnforced ? "bg-emerald-500 justify-end" : "bg-zinc-300 justify-start"
            }`}
          >
            <span className="h-3 w-3 rounded-full bg-white shadow-2xs" />
          </span>
        </button>
      </div>

      {/* Body: Member Roles + Live Audit Log */}
      <div className="flex-1 overflow-hidden bg-[#FAFAFA]/60 p-4 sm:p-5">
        <div
          className={`flex h-full flex-col justify-between gap-3 ${
            compact ? "" : "mx-auto w-full max-w-4xl"
          }`}
        >
        {/* Members Directory */}
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-3.5 shadow-2xs">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[11.5px] font-bold text-zinc-900">
              Team Directory &amp; Roles
            </span>
            <span className="font-mono text-[10px] text-zinc-400">
              3 active members
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between rounded-xl border border-zinc-100 bg-zinc-50/60 px-3 py-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#09090B] text-[9px] font-bold text-white">
                  SD
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[12px] font-semibold text-zinc-900">
                    Subham Das
                  </p>
                  <p className="truncate text-[10px] text-zinc-400">
                    subham@northstar.io
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-[#09090B] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                Owner
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-zinc-200/80 bg-white px-3 py-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-[9px] font-bold text-white">
                  AK
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[12px] font-semibold text-zinc-900">
                    Alex Kumar
                  </p>
                  <p className="truncate text-[10px] text-zinc-400">
                    alex@northstar.io
                  </p>
                </div>
              </div>
              <button
                type="button"
                data-demo-target="org-alex-role"
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition-colors ${
                  state.alexAdmin
                    ? "bg-[#DC2626] text-white"
                    : "border border-zinc-200 bg-zinc-100 text-zinc-700"
                }`}
              >
                {state.alexAdmin ? "Admin" : "Member"}
              </button>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-zinc-100 bg-zinc-50/60 px-3 py-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-700 text-[9px] font-bold text-white">
                  RP
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[12px] font-semibold text-zinc-900">
                    Riya Patel
                  </p>
                  <p className="truncate text-[10px] text-zinc-400">
                    riya@northstar.io
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 text-[10px] font-semibold text-zinc-700">
                Member
              </span>
            </div>
          </div>
        </div>

        {/* Live Audit Stream */}
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-3.5 shadow-2xs">
          <div className="mb-2 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-zinc-500">
              <ShieldCheck size={12} className="text-emerald-600" />
              Organization Audit Log
            </span>
            <span className="font-mono text-[9.5px] font-semibold text-emerald-700">
              {state.ssoEnforced ? "SSO Enforced" : "Live stream"}
            </span>
          </div>

          <div className="space-y-1.5">
            {auditEvents.slice(0, 2).map((ev) => (
              <div
                key={ev.action}
                className="hq-arrive flex items-center justify-between gap-2 rounded-lg border border-zinc-100 bg-zinc-50/80 px-2.5 py-1.5 text-[10.5px]"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <code className="shrink-0 rounded border border-zinc-200 bg-white px-1.5 py-0.2 font-mono text-[9.5px] font-semibold text-[#DC2626]">
                    {ev.action}
                  </code>
                  <span className="truncate font-medium text-zinc-700">
                    {ev.detail}
                  </span>
                </div>
                <span className="shrink-0 font-mono text-[9.5px] text-zinc-400">
                  {ev.time}
                </span>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>

      <AnimatedCursor name="Subham" color="#DC2626" cursor={cursor} />
    </div>
  );
}

