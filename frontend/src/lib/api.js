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

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`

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

/* -------------------------------- auth ------------------------------------ */

/**
 * Logs in against the real credential check on the server (BCrypt hash in
 * the admin_users table) and returns a signed, time-limited JWT. Throws
 * ApiError(401) on a wrong username/password, ApiError(429) if the caller has
 * been rate-limited for too many attempts.
 */
export function login(username, password) {
  return request('/api/auth/login', { method: 'POST', body: { username, password } })
}

/* -------------------------------- admin ---------------------------------- */

/** Paginated lead listing with optional search term and status filter. */
export function fetchLeads({ q, status, page = 0, size = 50 }, token) {
  const params = new URLSearchParams()
  if (q) params.set('q', q)
  if (status) params.set('status', status)
  params.set('page', String(page))
  params.set('size', String(size))
  return request(`/api/leads?${params}`, { token })
}

/** Aggregate status counts for the dashboard cards. */
export function fetchStats(token) {
  return request('/api/leads/stats', { token })
}

/** Move a lead to a new pipeline status. */
export function updateLeadStatus(id, status, token) {
  return request(`/api/leads/${id}/status`, {
    method: 'PATCH',
    body: { status },
    token,
  })
}
