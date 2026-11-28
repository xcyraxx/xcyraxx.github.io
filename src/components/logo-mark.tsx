export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 22 22"
      aria-hidden="true"
      className={className}
      style={{ color: "var(--accent)" }}
    >
      <rect
        x="5"
        y="5"
        width="12"
        height="12"
        transform="rotate(45 11 11)"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="11" cy="11" r="1.8" fill="currentColor" />
    </svg>
  );
}