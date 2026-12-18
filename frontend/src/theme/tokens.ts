/**
 * Semantic design tokens for BAiTI (Warm Stone + Deep Pandan Green).
 * All surfaces, borders, inks, and status colors resolve through CSS variables
 * defined in `src/styles.css` so future dark or night modes remain a token swap.
 */
export const BAITI_TOKENS = {
  colors: {
    canvas: 'var(--surface-bg)',
    card: 'var(--surface-card)',
    subtle: 'var(--surface-subtle)',
    hover: 'var(--surface-hover)',
    passSurface: 'var(--surface-pass)',
    passInk: 'var(--surface-pass-ink)',
    textPrimary: 'var(--text-primary)',
    textSecondary: 'var(--text-secondary)',
    textMuted: 'var(--text-muted)',
    borderSubtle: 'var(--border-subtle)',
    borderControl: 'var(--border-control)',
    accentPrimary: 'var(--accent-primary)',
    accentHover: 'var(--accent-hover)',
    accentSoft: 'var(--accent-soft)',
    accentInk: 'var(--accent-ink)',
    focusRing: 'var(--focus-ring)',
  },
  semanticTones: ['neutral', 'info', 'positive', 'warning', 'danger'] as const,
} as const

export type SemanticTone = (typeof BAITI_TOKENS.semanticTones)[number]
