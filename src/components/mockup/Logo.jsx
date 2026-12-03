export default function Logo({
  className = "w-auto h-full max-h-8",
  iconOnly = false,
  light = false,
  allWhite = false,
  decorative = false,
}) {
  const ink = light || allWhite ? "#FFFFFF" : "#09090B";
  const spurInk = allWhite ? "#FFFFFF" : "#DC2626";
  const subInk = light || allWhite ? "#A1A1AA" : "#71717A";

  if (iconOnly) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="none"
        className={className}
        aria-hidden={decorative ? "true" : undefined}
        aria-label={decorative ? undefined : "HQ icon"}
      >
        <rect x="0" y="0" width="7.5" height="32" fill={ink} />
        <rect x="7.5" y="11" width="11" height="7" fill={ink} />
        <rect x="18.5" y="0" width="7.5" height="20" fill={ink} />
        <polygon
          points="18.5,20 26,20 32,26 32,32 26,32 18.5,24.5"
          fill={spurInk}
        />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 196 36"
      fill="none"
      className={className}
      aria-hidden={decorative ? "true" : undefined}
      aria-label={decorative ? undefined : "HQ Connect logo"}
    >
      <g transform="translate(0, 2)">
        <rect x="0" y="0" width="7.5" height="32" fill={ink} />
        <rect x="7.5" y="11" width="11" height="7" fill={ink} />
        <rect x="18.5" y="0" width="7.5" height="20" fill={ink} />
        <polygon
          points="18.5,20 26,20 32,26 32,32 26,32 18.5,24.5"
          fill={spurInk}
        />
      </g>

      <g transform="translate(45, 4)">
        <path
          d="M0 2 H5.5 V12.5 H16.5 V2 H22 V26 H16.5 V17.5 H5.5 V26 H0 V2 Z"
          fill={ink}
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M40 2 C33.37 2 28 7.37 28 14 C28 20.63 33.37 26 40 26 C42.2 26 44.25 25.4 46 24.38 L48.8 27.2 L52.7 23.3 L49.9 20.5 C51.22 18.66 52 16.42 52 14 C52 7.37 46.63 2 40 2 Z M40 7 C43.86 7 47 10.14 47 14 C47 17.86 43.86 21 40 21 C36.14 21 33 17.86 33 14 C33 10.14 36.14 7 40 7 Z"
          fill={ink}
        />
      </g>

      <text
        x="112"
        y="23"
        fontFamily="'Geist Variable', 'Geist', -apple-system, BlinkMacSystemFont, sans-serif"
        fontSize="10.5"
        fontWeight="700"
        letterSpacing="3.5"
        fill={subInk}
      >
        CONNECT
      </text>
    </svg>
  );
}
