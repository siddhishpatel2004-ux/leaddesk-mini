import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowClockwise,
  ArrowLeft,
  MagnifyingGlass,
  SignOut,
  WarningCircle,
  X,
} from '@phosphor-icons/react'
import LoginGate from '../components/admin/LoginGate'
import LeadsTable from '../components/admin/LeadsTable'
import { LEAD_STATUSES } from '../lib/constants'
import { fetchLeads, fetchStats, updateLeadStatus, ApiError } from '../lib/api'

const TOKEN_KEY = 'leaddesk.token'
const USER_KEY = 'leaddesk.user'
const EXPIRES_KEY = 'leaddesk.expiresAt'

/**
 * Reads any session kept for this tab so a refresh doesn't sign you out -
 * but only if the JWT's own expiry (checked client-side purely for UX) hasn't
 * already passed. The server independently re-validates the token's
 * signature and expiry on every request regardless of what this check does.
 */
function loadStoredAuth() {
  try {
    const token = sessionStorage.getItem(TOKEN_KEY)
    const user = sessionStorage.getItem(USER_KEY)
    const expiresAt = Number(sessionStorage.getItem(EXPIRES_KEY))

    if (!token || !expiresAt || Date.now() >= expiresAt) return null
    return { token, user: user || 'admin', expiresAt }
  } catch {
    return null
  }
}

function persistAuth(token, user, expiresAt) {
  try {
    sessionStorage.setItem(TOKEN_KEY, token)
    sessionStorage.setItem(USER_KEY, user)
    sessionStorage.setItem(EXPIRES_KEY, String(expiresAt))
  } catch {
    // Private-mode storage failure is non-fatal; auth just won't survive a reload.
  }
}

function clearStoredAuth() {
  try {
    sessionStorage.removeItem(TOKEN_KEY)
    sessionStorage.removeItem(USER_KEY)
    sessionStorage.removeItem(EXPIRES_KEY)
  } catch {
    /* nothing recoverable to do */
  }
}

export default function Admin() {
  const [auth, setAuth] = useState(loadStoredAuth)
  const [leads, setLeads] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [pendingId, setPendingId] = useState(null)

  const [searchInput, setSearchInput] = useState('')
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  // Guards against an in-flight response from a stale query overwriting the
  // results of a newer one.
  const requestIdRef = useRef(0)

  /* Debounce typing so we aren't firing a request per keystroke. */
  useEffect(() => {
    const timer = setTimeout(() => setQuery(searchInput.trim()), 300)
    return () => clearTimeout(timer)
  }, [searchInput])

  const load = useCallback(async () => {
    if (!auth) return
    const requestId = ++requestIdRef.current

    setLoading(true)
    setError(null)

    try {
      const [leadsPage, statsPayload] = await Promise.all([
        fetchLeads({ q: query, status: statusFilter, page: 0, size: 100 }, auth.token),
        fetchStats(auth.token),
      ])

      if (requestId !== requestIdRef.current) return // superseded
      setLeads(leadsPage.content)
      setStats(statsPayload)
    } catch (err) {
      if (requestId !== requestIdRef.current) return

      // A rejected session should return to the sign-in screen, not sit on a
      // dashboard that can't load.
      if (err instanceof ApiError && (err.status === 401 || err.status === 403)) {
        handleSignOut()
        return
      }
      setError(err?.message || 'Could not load leads.')
    } finally {
      if (requestId === requestIdRef.current) setLoading(false)
    }
  }, [auth, query, statusFilter])

  useEffect(() => {
    load()
  }, [load])

  const handleAuthenticated = (token, user, expiresInSeconds) => {
    const expiresAt = Date.now() + expiresInSeconds * 1000
    persistAuth(token, user, expiresAt)
    setAuth({ token, user, expiresAt })
  }

  function handleSignOut() {
    clearStoredAuth()
    setAuth(null)
    setLeads([])
    setStats(null)
  }

  // Proactively sign out once the token's own expiry passes, rather than
  // waiting for the next API call to fail with a 401 and surface an error.
  useEffect(() => {
    if (!auth) return
    const msRemaining = auth.expiresAt - Date.now()
    if (msRemaining <= 0) {
      handleSignOut()
      return
    }
    const timer = setTimeout(handleSignOut, msRemaining)
    return () => clearTimeout(timer)
  }, [auth])

  /** Optimistic status change, rolled back if the server rejects it. */
  const handleStatusChange = async (id, nextStatus) => {
    const previous = leads
    setPendingId(id)
    setLeads((current) =>
      current.map((lead) => (lead.id === id ? { ...lead, status: nextStatus } : lead)),
    )

    try {
      await updateLeadStatus(id, nextStatus, auth.token)
      const refreshed = await fetchStats(auth.token)
      setStats(refreshed)
      // Drop the row if it no longer matches the active status filter.
      if (statusFilter && statusFilter !== nextStatus) {
        setLeads((current) => current.filter((lead) => lead.id !== id))
      }
    } catch (err) {
      setLeads(previous)
      setError(err?.message || 'Could not update that lead.')
    } finally {
      setPendingId(null)
    }
  }

  const statCards = useMemo(
    () => [
      { label: 'Total leads', value: stats?.total },
      { label: 'New', value: stats?.newLeads, accent: true },
      { label: 'Contacted', value: stats?.contacted },
      { label: 'Closed', value: stats?.closed },
    ],
    [stats],
  )

  if (!auth) return <LoginGate onAuthenticated={handleAuthenticated} />

  const isFiltered = Boolean(query || statusFilter)

  return (
    <div className="min-h-dvh">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs text-ink-muted transition-colors hover:text-ink"
            >
              <ArrowLeft size={13} weight="bold" />
              LeadDesk Mini
            </Link>
            <h1 className="mt-1 font-display text-xl font-bold text-ink">LeadDesk</h1>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-ink-muted sm:inline">
              Signed in as <span className="text-ink">{auth.user}</span>
            </span>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 border border-line-strong px-4 py-2 text-sm text-ink transition-colors hover:border-ink"
            >
              <SignOut size={15} weight="bold" />
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        {/* Stat cards */}
        <div className="grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
          {statCards.map((card) => (
            <div key={card.label} className="bg-surface px-5 py-6">
              <p className="eyebrow text-ink-faint">{card.label}</p>
              <p
                className={`tabular mt-3 font-display text-3xl font-bold ${
                  card.accent ? 'text-gold' : 'text-ink'
                }`}
              >
                {card.value ?? '—'}
              </p>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <MagnifyingGlass
              size={17}
              weight="bold"
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint"
            />
            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search name, email, or message"
              aria-label="Search leads"
              className="w-full border border-line-strong bg-surface py-3 pl-11 pr-10 text-base text-ink transition-colors placeholder:text-ink-faint hover:border-ink-faint focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => setSearchInput('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-faint transition-colors hover:text-ink"
              >
                <X size={15} weight="bold" />
              </button>
            )}
          </div>

          {/* Status filter */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by status">
            <button
              type="button"
              onClick={() => setStatusFilter('')}
              aria-pressed={statusFilter === ''}
              className={`border px-4 py-2 text-sm transition-colors ${
                statusFilter === ''
                  ? 'border-ink bg-ink text-canvas'
                  : 'border-line-strong text-ink-soft hover:border-ink'
              }`}
            >
              All
            </button>
            {LEAD_STATUSES.map((status) => (
              <button
                key={status.value}
                type="button"
                onClick={() => setStatusFilter(status.value)}
                aria-pressed={statusFilter === status.value}
                className={`border px-4 py-2 text-sm transition-colors ${
                  statusFilter === status.value
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-line-strong text-ink-soft hover:border-ink'
                }`}
              >
                {status.label}
              </button>
            ))}
          </div>
        </div>

        {/* Error banner with a recovery path */}
        {error && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 flex flex-wrap items-center justify-between gap-3 border border-danger/30 bg-danger-wash px-4 py-3 text-sm text-danger"
          >
            <span className="flex items-start gap-2">
              <WarningCircle size={17} weight="fill" className="mt-0.5 shrink-0" />
              {error}
            </span>
            <button
              type="button"
              onClick={load}
              className="inline-flex items-center gap-1.5 border border-danger/40 px-3 py-1.5 font-medium transition-colors hover:bg-danger hover:text-white"
            >
              <ArrowClockwise size={14} weight="bold" />
              Retry
            </button>
          </motion.div>
        )}

        <p className="mt-6 text-sm text-ink-muted" aria-live="polite">
          {loading
            ? 'Loading leads…'
            : `${leads.length} ${leads.length === 1 ? 'lead' : 'leads'}${
                isFiltered ? ' matching your filters' : ''
              }`}
        </p>

        <div className="mt-3">
          <LeadsTable
            leads={leads}
            loading={loading}
            filtered={isFiltered}
            pendingId={pendingId}
            onStatusChange={handleStatusChange}
          />
        </div>
      </main>
    </div>
  )
}
