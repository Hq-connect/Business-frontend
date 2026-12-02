/**
 * Crisp architectural corner grid for "Everything your team needs":
 * Top-right 48x48 hairline grid with dual intersecting vertical + horizontal fade masks.
 */
export default function ConstellationBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div
        className="absolute top-0 right-0 h-[44%] w-full"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(9, 9, 11, 0.075) 1px, transparent 1px), linear-gradient(to bottom, rgba(9, 9, 11, 0.075) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 38%, transparent 100%), linear-gradient(to left, black 0%, black 28%, transparent 62%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 38%, transparent 100%), linear-gradient(to left, black 0%, black 28%, transparent 62%)",
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      />
    </div>
  );
}
