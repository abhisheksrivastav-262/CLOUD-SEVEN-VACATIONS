import { Link } from "@tanstack/react-router";
function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className={compact ? "brand-mark brand-mark-compact" : "brand-mark"} aria-hidden="true">
      <svg viewBox="0 0 64 64" fill="none">
        <circle cx="29" cy="28" r="17" className="mark-sun" />
        <path d="M13 39c9 5 23 5 33-1" className="mark-wave" />
        <path d="M13 44c9 5 21 5 30 1" className="mark-wave mark-wave-two" />
        <path d="M44 9 28 29l13-4-7 12 22-24-13 5 1-9Z" className="mark-plane" />
        <path d="M20 30c-4-7-8-10-13-11m10 11c0-6-1-10-4-14m5 14c2-7 5-11 10-14" className="mark-palm" />
      </svg>
    </span>
  );
}

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link className={footer ? "brand brand-footer" : "brand"} to="/" aria-label="CLOUD SEVEN VACATIONS home">
      <BrandMark compact={footer} />
      <span className="brand-copy">
        <span className="brand-cloud">CLOUD SEVEN</span>
        <span className="brand-vacations">VACATIONS</span>
      </span>
    </Link>
  );
}

