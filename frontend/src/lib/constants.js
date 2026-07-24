/**
 * Mirrors the backend enums (com.digitalheroes.leaddesk.model).
 * Keys must stay in sync with the Java enum constant names, since those are
 * what the API serialises and accepts.
 */

export const BUDGET_RANGES = [
  { value: 'UNDER_1K', label: 'Under $1,000' },
  { value: 'FROM_1K_5K', label: '$1,000 – $5,000' },
  { value: 'FROM_5K_15K', label: '$5,000 – $15,000' },
  { value: 'FROM_15K_50K', label: '$15,000 – $50,000' },
  { value: 'OVER_50K', label: '$50,000+' },
]

export const LEAD_STATUSES = [
  { value: 'NEW', label: 'New' },
  { value: 'CONTACTED', label: 'Contacted' },
  { value: 'CLOSED', label: 'Closed' },
]

/** Visual treatment per status, used by the admin badge + filter chips. */
export const STATUS_STYLES = {
  NEW: {
    label: 'New',
    dot: 'bg-gold',
    chip: 'bg-gold-wash text-gold-deep border-gold/30',
  },
  CONTACTED: {
    label: 'Contacted',
    dot: 'bg-ink-soft',
    chip: 'bg-elevated text-ink-soft border-line-strong',
  },
  CLOSED: {
    label: 'Closed',
    dot: 'bg-success',
    chip: 'bg-success-wash text-success border-success/30',
  },
}

/** Field limits kept identical to the server-side Bean Validation rules. */
export const FIELD_LIMITS = {
  name: { max: 120 },
  email: { max: 254 },
  message: { min: 10, max: 2000 },
}
