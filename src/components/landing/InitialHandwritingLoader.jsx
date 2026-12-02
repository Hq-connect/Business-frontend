import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const SPEED_MAP = {
  slow: 42,
  normal: 62,
  fast: 92,
};

const PEN_SIZE_SCALE = {
  thin: 0.85,
  medium: 1,
  bold: 1.18,
};

/*
 * Exact Logo.jsx (iconOnly) 32x32 geometry masked by sequential dash strokes:
 * Left Pillar -> Right Pillar -> 6-point Q Spur -> Center Crossbeam.
 * Center white crossbeam pivot is (13.0, 14.5).
 */
const HQ_STROKES = [
  {
    id: "left-pillar",
    maskId: "hq-loader-mask-0",
    d: "M 3.75 -0.2 L 3.75 32.2",
    maskWidth: 10,
    fallbackLength: 33,
    pauseAfterMs: 115,
    shape: { type: "rect", x: 0, y: 0, width: 7.5, height: 32 },
  },
  {
    id: "right-pillar",
    maskId: "hq-loader-mask-1",
    d: "M 22.25 -0.2 L 22.25 20.2",
    maskWidth: 10,
    fallbackLength: 21,
    pauseAfterMs: 75,
    shape: { type: "rect", x: 18.5, y: 0, width: 7.5, height: 20 },
  },
  {
    id: "q-spur",
    maskId: "hq-loader-mask-2",
    d: "M 19.1 19.1 L 32.4 32.4",
    maskWidth: 12,
    fallbackLength: 19,
    pauseAfterMs: 120,
    shape: {
      type: "polygon",
      points: "18.5,20 26,20 32,26 32,32 26,32 18.5,24.5",
    },
  },
  {
    id: "crossbeam",
    maskId: "hq-loader-mask-3",
    d: "M 7.3 14.5 L 18.7 14.5",
    maskWidth: 10,
    fallbackLength: 12,
    pauseAfterMs: 0,
    shape: { type: "rect", x: 7.5, y: 11, width: 11, height: 7 },
  },
];

const PIVOT_X = 13.0;
const PIVOT_Y = 14.5;
const ZOOM_DURATION_MS = 780;
const HOLD_DURATION_MS = 180;
const EXIT_FADE_MS = 320;

export default function InitialHandwritingLoader({
  penSpeed = "normal",
  inkColor = "#FFFFFF",
  penSize = "medium",
  showPen = true,
  onComplete,
}) {
  const prefersReduced = useReducedMotion();
  const stageGroupRef = useRef(null);
  const pathRefs = useRef([]);
  const penRef = useRef(null);
  const onCompleteRef = useRef(onComplete);

  const [reducedVisible, setReducedVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const penScale = PEN_SIZE_SCALE[penSize] ?? PEN_SIZE_SCALE.medium;
  const speedUnitsPerSec = SPEED_MAP[penSpeed] ?? SPEED_MAP.normal;

  useEffect(() => {
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    window.lenis?.stop?.();

    const restoreScroll = () => {
      document.documentElement.style.overflow = prevOverflow;
      window.lenis?.start?.();
    };

    if (prefersReduced) {
      const fadeInTimer = setTimeout(() => setReducedVisible(true), 20);
      const exitTimer = setTimeout(() => setExiting(true), 520);
      const doneTimer = setTimeout(() => {
        restoreScroll();
        onCompleteRef.current?.();
      }, 520 + EXIT_FADE_MS);

      return () => {
        clearTimeout(fadeInTimer);
        clearTimeout(exitTimer);
        clearTimeout(doneTimer);
        restoreScroll();
      };
    }

    const stageGroupEl = stageGroupRef.current;
    const elements = HQ_STROKES.map((_, i) => pathRefs.current[i]).filter(Boolean);

    if (!stageGroupEl || elements.length !== HQ_STROKES.length) {
      restoreScroll();
      onCompleteRef.current?.();
      return undefined;
    }

    const applyStageTransform = (u) => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const baseSize = W < 640 ? 96 : 112;
      const baseScale = baseSize / 32;

      const restPivotX = W / 2 + (PIVOT_X - 16) * baseScale;
      const restPivotY = H / 2 + (PIVOT_Y - 16) * baseScale;

      const targetZoom = Math.max(
        85,
        Math.ceil((Math.max(W / 26, H / 7) / baseScale) * 1.35)
      );

      const zoom = u <= 0 ? 1 : Math.pow(targetZoom, Math.pow(u, 2.15));
      const totalScale = baseScale * zoom;

      const anchorX = restPivotX + (W / 2 - restPivotX) * u;
      const anchorY = restPivotY + (H / 2 - restPivotY) * u;

      stageGroupEl.setAttribute(
        "transform",
        `translate(${anchorX.toFixed(2)}, ${anchorY.toFixed(2)}) scale(${totalScale.toFixed(3)}) translate(-${PIVOT_X}, -${PIVOT_Y})`
      );
    };

    applyStageTransform(0);
    stageGroupEl.style.opacity = "1";

    const metrics = elements.map((el) => {
      const len = el.getTotalLength();
      return {
        el,
        len,
        startPt: el.getPointAtLength(0),
        endPt: el.getPointAtLength(len),
      };
    });

    // Hide each mask stroke behind a dash as long as itself before frame 1
    metrics.forEach(({ el, len }) => {
      el.style.strokeDasharray = `${len} ${len + 4}`;
      el.style.strokeDashoffset = `${len}`;
      el.style.opacity = "0";
    });

    // Sequential draw + pen-lift pause timeline
    const segments = [];
    let cursorMs = 0;

    metrics.forEach((m, idx) => {
      const drawDurationMs = (m.len / speedUnitsPerSec) * 1000;
      segments.push({
        type: "draw",
        strokeIndex: idx,
        startMs: cursorMs,
        endMs: cursorMs + drawDurationMs,
        durationMs: drawDurationMs,
      });
      cursorMs += drawDurationMs;

      const pauseMs = HQ_STROKES[idx].pauseAfterMs;
      if (pauseMs > 0 && idx < metrics.length - 1) {
        segments.push({
          type: "pause",
          fromIndex: idx,
          toIndex: idx + 1,
          startMs: cursorMs,
          endMs: cursorMs + pauseMs,
          durationMs: pauseMs,
        });
        cursorMs += pauseMs;
      }
    });

    const totalDrawMs = cursorMs;
    const zoomStartMs = totalDrawMs + HOLD_DURATION_MS;
    const zoomEndMs = zoomStartMs + ZOOM_DURATION_MS;

    let rafId = 0;
    let doneTimer = 0;
    let startTime = null;
    let exitTriggered = false;

    const tick = (now) => {
      if (startTime === null) {
        startTime = now;
      }
      const elapsed = now - startTime;

      // Stage 1: Reveal exact Logo.jsx shapes stroke by stroke
      if (elapsed < totalDrawMs) {
        applyStageTransform(0);

        const activeSeg =
          segments.find((s) => elapsed >= s.startMs && elapsed < s.endMs) ||
          segments[segments.length - 1];

        if (activeSeg.type === "draw") {
          const i = activeSeg.strokeIndex;
          const progress = Math.min(
            1,
            Math.max(0, (elapsed - activeSeg.startMs) / activeSeg.durationMs)
          );

          metrics.forEach(({ el, len }, idx) => {
            if (idx < i) {
              el.style.opacity = "1";
              el.style.strokeDashoffset = "0";
            } else if (idx > i) {
              el.style.opacity = "0";
              el.style.strokeDashoffset = `${len}`;
            } else {
              el.style.opacity = "1";
              el.style.strokeDashoffset = `${len * (1 - progress)}`;
            }
          });

          if (showPen && penRef.current) {
            const { el, len } = metrics[i];
            const pt = el.getPointAtLength(len * progress);
            penRef.current.style.opacity = "1";
            penRef.current.setAttribute(
              "transform",
              `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)}) rotate(42) scale(${penScale})`
            );
          }
        } else {
          const fromIdx = activeSeg.fromIndex;
          const toIdx = activeSeg.toIndex;
          const q = Math.min(
            1,
            Math.max(0, (elapsed - activeSeg.startMs) / activeSeg.durationMs)
          );

          metrics.forEach(({ el, len }, idx) => {
            if (idx <= fromIdx) {
              el.style.opacity = "1";
              el.style.strokeDashoffset = "0";
            } else {
              el.style.opacity = "0";
              el.style.strokeDashoffset = `${len}`;
            }
          });

          if (showPen && penRef.current) {
            const fromPt = metrics[fromIdx].endPt;
            const toPt = metrics[toIdx].startPt;
            const eased = q * q * (3 - 2 * q);
            const liftArc = Math.sin(Math.PI * q) * 2.1;
            const x = fromPt.x + (toPt.x - fromPt.x) * eased;
            const y = fromPt.y + (toPt.y - fromPt.y) * eased - liftArc;
            const angle = 42 - Math.sin(Math.PI * q) * 8;

            penRef.current.style.opacity = "1";
            penRef.current.setAttribute(
              "transform",
              `translate(${x.toFixed(2)}, ${y.toFixed(2)}) rotate(${angle.toFixed(2)}) scale(${penScale})`
            );
          }
        }

        rafId = requestAnimationFrame(tick);
        return;
      }

      // Ensure all shapes are completely revealed and fade pen out during settle
      metrics.forEach(({ el }) => {
        el.style.opacity = "1";
        el.style.strokeDashoffset = "0";
      });
      if (penRef.current) {
        penRef.current.style.opacity = "0";
      }

      // Stage 2: Brief settle on clean all-white HQ monogram
      if (elapsed < zoomStartMs) {
        applyStageTransform(0);
        rafId = requestAnimationFrame(tick);
        return;
      }

      // Stage 3: Infinite-vector zoom into the center white crossbeam
      const u = Math.min(
        1,
        Math.max(0, (elapsed - zoomStartMs) / ZOOM_DURATION_MS)
      );
      applyStageTransform(u);

      if (u >= 0.92 && !exitTriggered) {
        exitTriggered = true;
        setExiting(true);
        doneTimer = setTimeout(() => {
          restoreScroll();
          onCompleteRef.current?.();
        }, EXIT_FADE_MS + 20);
      }

      if (elapsed < zoomEndMs) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(doneTimer);
      restoreScroll();
    };
  }, [prefersReduced, speedUnitsPerSec, penScale, showPen]);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-[100] bg-[#0A0A0A] transition-opacity duration-320 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? "opacity-0 pointer-events-none" : "opacity-100 pointer-events-auto"
      }`}
    >
      <span className="sr-only">HQ</span>

      {prefersReduced ? (
        <div className="flex h-full w-full items-center justify-center">
          <div
            className={`w-[96px] sm:w-[112px] transition-opacity duration-360 ease-out ${
              reducedVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="w-full h-auto overflow-visible"
            >
              {HQ_STROKES.map((stroke) =>
                stroke.shape.type === "polygon" ? (
                  <polygon
                    key={stroke.id}
                    points={stroke.shape.points}
                    fill={inkColor}
                  />
                ) : (
                  <rect
                    key={stroke.id}
                    x={stroke.shape.x}
                    y={stroke.shape.y}
                    width={stroke.shape.width}
                    height={stroke.shape.height}
                    fill={inkColor}
                  />
                )
              )}
            </svg>
          </div>
        </div>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="block h-full w-full"
        >
          <defs>
            {HQ_STROKES.map((stroke, idx) => (
              <mask
                key={stroke.maskId}
                id={stroke.maskId}
                maskUnits="userSpaceOnUse"
                x="-8"
                y="-8"
                width="48"
                height="48"
              >
                <path
                  ref={(node) => {
                    pathRefs.current[idx] = node;
                  }}
                  d={stroke.d}
                  stroke="#FFFFFF"
                  strokeWidth={stroke.maskWidth}
                  strokeLinecap="butt"
                  style={{
                    strokeDasharray: `${stroke.fallbackLength} ${stroke.fallbackLength + 4}`,
                    strokeDashoffset: stroke.fallbackLength,
                    opacity: 0,
                  }}
                />
              </mask>
            ))}
          </defs>

          <g ref={stageGroupRef} style={{ opacity: 0 }}>
            {HQ_STROKES.map((stroke) => {
              const maskAttr = `url(#${stroke.maskId})`;
              if (stroke.shape.type === "polygon") {
                return (
                  <polygon
                    key={stroke.id}
                    points={stroke.shape.points}
                    fill={inkColor}
                    mask={maskAttr}
                  />
                );
              }
              return (
                <rect
                  key={stroke.id}
                  x={stroke.shape.x}
                  y={stroke.shape.y}
                  width={stroke.shape.width}
                  height={stroke.shape.height}
                  fill={inkColor}
                  mask={maskAttr}
                />
              );
            })}

            {showPen && (
              <g
                ref={penRef}
                style={{ opacity: 0, transition: "opacity 150ms ease" }}
              >
                <path d="M 0 0 L -0.85 -2.2 L 0.85 -2.2 Z" fill={inkColor} />
                <line
                  x1="0"
                  y1="-0.3"
                  x2="0"
                  y2="-1.6"
                  stroke="#0A0A0A"
                  strokeWidth="0.26"
                  strokeLinecap="round"
                />
                <rect
                  x="-0.95"
                  y="-3.05"
                  width="1.9"
                  height="0.85"
                  rx="0.25"
                  fill="#0A0A0A"
                  stroke={inkColor}
                  strokeWidth="0.34"
                />
                <path
                  d="M -0.95 -3.05 L -0.95 -7.8 C -0.95 -8.4, 0.95 -8.4, 0.95 -7.8 L 0.95 -3.05 Z"
                  fill={inkColor}
                />
                <line
                  x1="1.1"
                  y1="-6.9"
                  x2="1.1"
                  y2="-4.3"
                  stroke={inkColor}
                  strokeWidth="0.36"
                  strokeLinecap="round"
                />
              </g>
            )}
          </g>
        </svg>
      )}
    </div>
  );
}
