/** GrowDaily's mark: a navy tile with two teal steps climbing. `bold` is kept for callers that used the old mark. */
export function LogoMark({ className = "h-7 w-7" }: { className?: string; bold?: boolean }) {
  return (
    <svg viewBox="0 0 30 30" className={className} aria-hidden>
      <rect width="30" height="30" rx="7" fill="#0f1b2d" />
      <path d="M9 21 L9 13 L15 10 M15 21 L15 15 L21 12" stroke="#19a7c2" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
