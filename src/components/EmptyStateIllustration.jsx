export function EmptyColumnIllustration() {
  return (
    <svg className="empty-illustration" viewBox="0 0 112 76" aria-hidden="true" focusable="false">
      <path d="M19 20.5a5.5 5.5 0 0 1 5.5-5.5h63a5.5 5.5 0 0 1 5.5 5.5v43a5.5 5.5 0 0 1-5.5 5.5h-63a5.5 5.5 0 0 1-5.5-5.5z" fill="var(--surface-muted)" stroke="var(--line)" strokeWidth="1.5" />
      <path d="M19 26h74" stroke="var(--line)" strokeWidth="1.5" />
      <circle cx="27" cy="21" r="2" fill="var(--accent)" />
      <circle cx="34" cy="21" r="2" fill="var(--text-faint)" opacity=".55" />
      <rect x="31" y="36" width="50" height="22" rx="5" fill="var(--surface)" stroke="var(--line)" strokeWidth="1.5" />
      <path d="M39 43h20M39 49h12" stroke="var(--text-faint)" strokeWidth="2" strokeLinecap="round" opacity=".7" />
      <circle cx="72" cy="48" r="7" fill="var(--accent-soft)" />
      <path d="M72 44.5v7M68.5 48h7" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function NoResultsIllustration() {
  return (
    <svg className="empty-illustration empty-illustration-search" viewBox="0 0 112 76" aria-hidden="true" focusable="false">
      <rect x="20" y="14" width="67" height="49" rx="8" fill="var(--surface-muted)" stroke="var(--line)" strokeWidth="1.5" />
      <path d="M20 25h67" stroke="var(--line)" strokeWidth="1.5" />
      <circle cx="28" cy="19.5" r="2" fill="var(--text-faint)" opacity=".75" />
      <circle cx="35" cy="19.5" r="2" fill="var(--accent)" opacity=".75" />
      <path d="M34 35h25M34 42h19M34 49h13" stroke="var(--text-faint)" strokeWidth="2" strokeLinecap="round" opacity=".6" />
      <circle cx="70" cy="45" r="11" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2" />
      <path d="m78 53 8 8M66.5 45h7M70 41.5v7" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
