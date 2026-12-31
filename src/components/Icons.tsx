const base = {
  width: 18,
  height: 18,
  viewBox: "0 0 18 18",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export const ArrowLeft = () => (
  <svg {...base}>
    <path d="M15 9H3m5-5L3 9l5 5" />
  </svg>
);
export const ArrowRight = () => (
  <svg {...base}>
    <path d="M3 9h12m-5-5 5 5-5 5" />
  </svg>
);
export const Pause = () => (
  <svg {...base}>
    <path d="M6 4v10M12 4v10" />
  </svg>
);
export const Play = () => (
  <svg {...base} fill="currentColor">
    <path d="M6 4v10l8-5z" />
  </svg>
);
