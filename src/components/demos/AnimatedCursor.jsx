/**
 * Split-axis GPU-composited animated teammate cursor.
 * Outer span moves X with cubic-bezier(0.45, 0, 0.15, 1),
 * Inner span moves Y with cubic-bezier(0.3, 0.6, 0.25, 1),
 * producing a natural human curved trajectory with click ripples.
 */
export default function AnimatedCursor({
  name = "Alex",
  color = "#DC2626",
  cursor,
  carryNode = null,
}) {
  if (!cursor) return null;

  return (
    <span
      aria-hidden="true"
      className="hq-cursor"
      data-visible={cursor.visible ? "true" : "false"}
      data-pressed={cursor.pressed ? "true" : "false"}
      data-drag={cursor.drag ? "true" : "false"}
      style={{
        "--cx": `${cursor.x ?? 0}px`,
        "--cy": `${cursor.y ?? 0}px`,
        "--cursor-color": color,
      }}
    >
      <span className="hq-cursor-point">
        <svg
          width="22"
          height="26"
          viewBox="0 0 22 26"
          fill="none"
          className="hq-cursor-svg"
        >
          <path
            d="M2 2L19 16H10L6 24L2 2Z"
            fill="currentColor"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
        <span className="hq-cursor-label">{name}</span>
        {cursor.drag && carryNode ? (
          <div className="hq-cursor-carry">{carryNode}</div>
        ) : null}
      </span>
    </span>
  );
}

