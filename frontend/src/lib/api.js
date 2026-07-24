/**
 * Thin API client for the LeadDesk Spring Boot backend.
 *
 * Base URL comes from VITE_API_BASE_URL so the same build works against a
 * local backend in dev and the deployed backend in production.
 */

const BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'
).replace(/\/$/, '')

/**
 * Error carrying the parsed backend problem details, including the per-field
 * validation messages produced by the global exception handler.
 */
export class ApiError extends Error {
  constructor(message, { status, fieldErrors } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fieldErrors = fieldErrors || null
  }
}

/** Builds the HTTP Basic header the admin endpoints expect. */
export function encodeCredentials(username, password) {
  return `Basic ${btoa(`${username}:${password}`)}`
}

async function request(path, { method = 'GET', body, authHeader } = {}) {
  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (authHeader) headers.Authorization = authHeader

  let response
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    // Network-level failure: backend down, DNS, CORS preflight rejected.
    throw new ApiError(
      'Could not reach the server. Please check your connection and try again.',
      { status: 0 },
    )
  }

  if (response.status === 204) return null

  const payload = await response.json().catch(() => null)

  if (!response.ok) {
    throw new ApiError(payload?.message || `Request failed (${response.status})`, {
      status: response.status,
      fieldErrors: payload?.fieldErrors,
    })
  }

  return payload
}

/* ------------------------------- public ---------------------------------- */

/** Submit a lead from the landing-page form. */
export function submitLead(lead) {
  return request('/api/leads', { method: 'POST', body: lead })
}

/* -------------------------------- admin ---------------------------------- */

/** Paginated lead listing with optional search term and status filter. */
export function fetchLeads({ q, status, page = 0, size = 50 }, authHeader) {
  const params = new URLSearchParams()
  if (q) params.set('q', q)
  if (status) params.set('status', status)
  params.set('page', String(page))
  params.set('size', String(size))
  return request(`/api/leads?${params}`, { authHeader })
}

/** Aggregate status counts for the dashboard cards. */
export function fetchStats(authHeader) {
  return request('/api/leads/stats', { authHeader })
}

/** Move a lead to a new pipeline status. */
export function updateLeadStatus(id, status, authHeader) {
  return request(`/api/leads/${id}/status`, {
    method: 'PATCH',
    body: { status },
    authHeader,
  })
}

/**
 * Validates credentials by hitting a protected endpoint.
 * Resolves true on success, false on 401/403, and rethrows anything else so
 * genuine outages are not reported to the user as "wrong password".
 */
export async function verifyCredentials(authHeader) {
  try {
    await fetchStats(authHeader)
    return true
  } catch (error) {
    if (error instanceof ApiError && (error.status === 401 || error.status === 403)) {
      return false
    }
    throw error
  }
}
