import { BRAND } from "@/lib/drizzl/brand";

// Placeholder wordmark: the name set in the display face with a raindrop.
// TODO_CONTENT: replace with a drawn logo once the identity is final.
export default function Wordmark({ className = "" }) {
  return (
    <span
      className={`inline-flex items-baseline gap-1 font-display font-extrabold tracking-tight ${className}`}
    >
      {BRAND.wordmark}
      <svg viewBox="0 0 12 16" aria-hidden="true" className="h-[0.5em] w-auto translate-y-[0.02em]">
        <path d="M6 0 C6 4 0 7 0 11 a6 5 0 0 0 12 0 C12 7 6 4 6 0 Z" fill="var(--color-slicker)" />
      </svg>
    </span>
  );
}
