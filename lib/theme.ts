/**
 * 🎨 BRAND — Aura daily affirmations theme.
 *
 * Deep cosmic violet palette with gold accents.
 * All components import from here instead of hardcoding color strings.
 */

// ── Primary brand color ───────────────────────────────────────────────────────
export const ACCENT = '#8B5CF6'           // violet-500
export const ACCENT_DIM = 'rgba(139,92,246,0.14)'
export const ACCENT_BORDER = 'rgba(139,92,246,0.32)'
export const ACCENT_GLOW = 'rgba(139,92,246,0.22)'
export const ACCENT_LIGHT = '#C4B5FD'     // violet-300

// ── Secondary gold accent ──────────────────────────────────────────────────────
export const GOLD = '#F59E0B'
export const GOLD_DIM = 'rgba(245,158,11,0.14)'
export const GOLD_LIGHT = '#FCD34D'

// ── Backgrounds ───────────────────────────────────────────────────────────────
export const BG = '#08080F'               // ultra-dark with violet tint
export const SURFACE = '#12121E'          // cards, inputs
export const SURFACE2 = '#1C1C2E'         // elevated panels
export const SURFACE3 = '#262640'         // even more elevated

// ── Text ──────────────────────────────────────────────────────────────────────
export const TEXT_PRIMARY = '#ffffff'
export const TEXT_SECONDARY = 'rgba(255,255,255,0.55)'
export const TEXT_TERTIARY = 'rgba(255,255,255,0.28)'
export const TEXT_DISABLED = 'rgba(255,255,255,0.18)'

// ── Borders ───────────────────────────────────────────────────────────────────
export const BORDER = 'rgba(255,255,255,0.08)'
export const BORDER_ACTIVE = 'rgba(255,255,255,0.16)'

// ── Semantic ──────────────────────────────────────────────────────────────────
export const ERROR = '#f87171'
export const ERROR_DIM = 'rgba(248,113,113,0.10)'
export const WARNING = '#fbbf24'
export const SUCCESS = '#4ade80'

// ── Tab bar ───────────────────────────────────────────────────────────────────
export const TAB_ACTIVE = ACCENT
export const TAB_INACTIVE = 'rgba(255,255,255,0.35)'
export const TAB_HEIGHT = 72

// ── Category card gradients ────────────────────────────────────────────────────
export const CATEGORY_GRADIENTS: Record<string, [string, string, string]> = {
  confidence: ['#1e1b4b', '#4338ca', '#7c3aed'],
  gratitude:  ['#4a0520', '#9d174d', '#db2777'],
  health:     ['#052e16', '#166534', '#16a34a'],
  love:       ['#450a0a', '#b91c1c', '#f97316'],
  success:    ['#431407', '#92400e', '#d97706'],
  peace:      ['#0c1a4a', '#1e40af', '#3b82f6'],
  joy:        ['#2e1065', '#7e22ce', '#c026d3'],
  growth:     ['#1a2e05', '#3f6212', '#65a30d'],
  morning:    ['#3b0764', '#6b21a8', '#d97706'],
  strength:   ['#0f172a', '#1e3a5f', '#0284c7'],
}
