import { useState, useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Resolves exact local coordinates of [data-demo-target="<id>"] inside containerEl,
 * normalized against any parent 3D/scale transforms.
 */
function resolveTargetCoords(containerEl, targetId, opts = {}) {
  if (!containerEl || !targetId) return null;
  const targetEl = containerEl.querySelector(`[data-demo-target="${targetId}"]`);
  if (!targetEl) return null;

  const cRect = containerEl.getBoundingClientRect();
  const tRect = targetEl.getBoundingClientRect();
  const scaleX = cRect.width / (containerEl.offsetWidth || cRect.width) || 1;
  const scaleY = cRect.height / (containerEl.offsetHeight || cRect.height) || 1;

  const anchorX = opts.anchorX ?? 0.5;
  const anchorY = opts.anchorY ?? 0.55;

  const x =
    (tRect.left - cRect.left) / scaleX +
    (tRect.width / scaleX) * anchorX +
    (opts.offsetX ?? 0);
  const y =
    (tRect.top - cRect.top) / scaleY +
    (tRect.height / scaleY) * anchorY +
    (opts.offsetY ?? 0);

  return { x: Math.round(x), y: Math.round(y) };
}

/**
 * Declarative, viewport-aware timeline engine for HQ Connect product demos.
 * Supports optional `onCycleComplete`: when provided (e.g. inside HeroWorkspaceStage),
 * hands off cleanly to the next module tab instead of hard-resetting in place.
 */
export function useDemoTimeline({
  steps,
  initialState,
  reducedMotionState,
  loopMs = 9600,
  active = true,
  onCycleComplete,
}) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef(null);
  const onCompleteRef = useRef(onCycleComplete);
  const [inView, setInView] = useState(false);
  const [resetting, setResetting] = useState(false);

  useEffect(() => {
    onCompleteRef.current = onCycleComplete;
  }, [onCycleComplete]);

  const [cursor, setCursor] = useState(() => ({
    x: 48,
    y: 48,
    visible: false,
    pressed: false,
    drag: false,
    ...(initialState?.cursor || {}),
  }));
  const [state, setState] = useState(() => initialState);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;

    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.01, rootMargin: "120px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReduced || !active || !inView) {
      return undefined;
    }

    let timers = [];
    let cancelled = false;

    const scheduleCycle = (delayMs = 0) => {
      const startTimer = setTimeout(() => {
        if (cancelled) return;
        setResetting(false);
        setState(initialState);
        setCursor({
          x: initialState?.cursor?.x ?? 48,
          y: initialState?.cursor?.y ?? 48,
          visible: initialState?.cursor?.visible ?? false,
          pressed: false,
          drag: false,
        });

        steps.forEach((step) => {
          const t = setTimeout(() => {
            if (cancelled) return;

            if (step.patch) {
              setState((prev) =>
                typeof step.patch === "function"
                  ? step.patch(prev)
                  : { ...prev, ...step.patch }
              );
            }

            if (step.cursor) {
              const applyCursor = () => {
                if (cancelled) return;
                let coords = {};
                if (step.cursor.target) {
                  const resolved = resolveTargetCoords(
                    containerRef.current,
                    step.cursor.target,
                    step.cursor
                  );
                  if (resolved) coords = resolved;
                }
                setCursor((prev) => ({
                  ...prev,
                  ...step.cursor,
                  ...coords,
                  pressed: Boolean(step.cursor.pressed),
                }));

                if (step.cursor.pressed) {
                  const releaseTimer = setTimeout(() => {
                    if (!cancelled) {
                      setCursor((prev) => ({ ...prev, pressed: false }));
                    }
                  }, 220);
                  timers.push(releaseTimer);
                }
              };

              if (step.patch && step.cursor.target) {
                requestAnimationFrame(applyCursor);
              } else {
                applyCursor();
              }
            }
          }, step.at);
          timers.push(t);
        });

        // If parent handles tab rotation (`onCycleComplete`), hand off smoothly without self-loop fade
        const fadeTimer = setTimeout(() => {
          if (!cancelled && !onCompleteRef.current) {
            setResetting(true);
          }
        }, Math.max(loopMs - 380, 1200));

        const endTimer = setTimeout(() => {
          if (cancelled) return;
          timers.forEach(clearTimeout);
          timers = [];
          if (onCompleteRef.current) {
            onCompleteRef.current();
          } else {
            scheduleCycle(0);
          }
        }, loopMs);

        timers.push(fadeTimer, endTimer);
      }, delayMs);

      timers.push(startTimer);
    };

    scheduleCycle(0);

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, inView, prefersReduced, loopMs]);

  const effectiveState =
    prefersReduced && reducedMotionState ? reducedMotionState : state;
  const effectiveCursor = prefersReduced
    ? { ...cursor, visible: false, pressed: false, drag: false }
    : cursor;

  return {
    containerRef,
    cursor: effectiveCursor,
    state: effectiveState,
    resetting: prefersReduced ? false : resetting,
    paused: !inView || !active,
  };
}
