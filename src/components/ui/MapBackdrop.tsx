import { useId } from 'react'

/**
 * Faint street-map pattern used behind the hero and the journey section.
 * Drawn with currentColor so it works in both light and dark themes.
 */
export function MapBackdrop({ fade = 'center' }: { fade?: 'center' | 'top' }) {
  const id = useId()
  const mask =
    fade === 'center'
      ? 'radial-gradient(ellipse 75% 70% at 50% 45%, #000 25%, transparent 78%)'
      : 'linear-gradient(to bottom, transparent 0%, #000 14%, #000 86%, transparent 100%)'

  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none text-[var(--text-primary)]"
      style={{ opacity: 0.06, maskImage: mask, WebkitMaskImage: mask }}
    >
      <defs>
        <pattern id={id} width="360" height="360" patternUnits="userSpaceOnUse">
          {/* main roads */}
          <path d="M0 248 H360" stroke="currentColor" strokeWidth="7" />
          <path d="M196 0 V360" stroke="currentColor" strokeWidth="7" />
          {/* side streets */}
          <path d="M0 64 H360 M0 152 H196 M196 120 H360 M0 320 H360" stroke="currentColor" strokeWidth="2" />
          <path d="M52 0 V248 M124 64 V360 M276 0 V120 M300 120 V360" stroke="currentColor" strokeWidth="2" />
          {/* a diagonal avenue */}
          <path d="M0 360 L196 152 L360 20" stroke="currentColor" strokeWidth="3.5" fill="none" />
          {/* a roundabout and a few blocks */}
          <circle cx="196" cy="248" r="15" stroke="currentColor" strokeWidth="3" fill="none" />
          <rect x="66" y="78" width="44" height="60" rx="4" fill="currentColor" opacity="0.35" />
          <rect x="214" y="262" width="70" height="44" rx="4" fill="currentColor" opacity="0.35" />
          <rect x="140" y="268" width="40" height="38" rx="4" fill="currentColor" opacity="0.2" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
