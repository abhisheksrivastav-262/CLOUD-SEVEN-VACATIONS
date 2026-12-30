import { Link } from "@tanstack/react-router";

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link className={footer ? "brand brand-footer" : "brand"} to="/" aria-label="CLOUD SEVEN VACATIONS home">
      <img className="brand-logo" src="/brand/cloud-seven-logo.webp" alt="" width="64" height="64" decoding="async"/>
      <span className="brand-copy">
        <span className="brand-cloud">CLOUD SEVEN</span>
        <span className="brand-vacations">VACATIONS</span>
      </span>
    </Link>
  );
}
