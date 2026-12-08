// Flag component - renders an inline SVG flag for a given country code
// Uses consistent rounded rectangle shape with theme CSS custom-property tokens

interface FlagProps {
  code: string;  // 2-letter country code (in, pk, ph, za, zw, gb)
}

export function Flag({ code }: FlagProps) {
  const names: Record<string, string> = {
    in: 'IN',
    pk: 'PK',
    ph: 'PH',
    za: 'ZA',
    zw: 'ZW',
    gb: 'GB',
  };
  const label = names[code.toLowerCase()] ?? code.toUpperCase();
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" role="img" aria-label={label}>
      <rect x="1" y="1" width="22" height="22" rx="2" fill="var(--color-bg-tertiary)" stroke="var(--color-border-strong)" />
      <text x="12" y="16" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="600" fill="var(--color-fg-muted)">{label}</text>
    </svg>
  );
}
