import { FIELD_LIMITS } from './constants'

/**
 * Client-side mirror of the server's Bean Validation constraints.
 *
 * Messages are deliberately identical to the backend's, so a rule that only
 * the server catches (or a client/server drift) doesn't surface as differently
 * worded feedback for the same problem. The server remains the source of
 * truth - this exists to give immediate feedback, not to replace it.
 */

// Pragmatic address check: one @, no spaces, a dotted domain.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateField(name, value) {
  switch (name) {
    case 'name': {
      const trimmed = value.trim()
      if (!trimmed) return 'Name is required'
      if (trimmed.length > FIELD_LIMITS.name.max)
        return `Name must be at most ${FIELD_LIMITS.name.max} characters`
      return null
    }

    case 'email': {
      const trimmed = value.trim()
      if (!trimmed) return 'Email is required'
      if (!EMAIL_PATTERN.test(trimmed)) return 'Enter a valid email address'
      if (trimmed.length > FIELD_LIMITS.email.max)
        return `Email must be at most ${FIELD_LIMITS.email.max} characters`
      return null
    }

    case 'budgetRange':
      return value ? null : 'Please select a budget range'

    case 'message': {
      const trimmed = value.trim()
      if (!trimmed) return 'Message is required'
      if (trimmed.length < FIELD_LIMITS.message.min || trimmed.length > FIELD_LIMITS.message.max)
        return `Message must be between ${FIELD_LIMITS.message.min} and ${FIELD_LIMITS.message.max} characters`
      return null
    }

    default:
      return null
  }
}

/** Validates every field, returning a { field: message } map of failures. */
export function validateForm(values) {
  return Object.entries(values).reduce((errors, [field, value]) => {
    const message = validateField(field, value)
    if (message) errors[field] = message
    return errors
  }, {})
}
