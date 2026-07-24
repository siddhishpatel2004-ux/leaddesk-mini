import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, CircleNotch, Lock, WarningCircle } from '@phosphor-icons/react'
import { TextField } from '../ui/Field'
import { encodeCredentials, verifyCredentials } from '../../lib/api'

/**
 * Credential gate for the admin area.
 *
 * Credentials are verified against a protected endpoint before being accepted,
 * so a bad password fails here rather than producing a broken dashboard.
 */
export default function LoginGate({ onAuthenticated }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError(null)

    if (!username.trim() || !password) {
      setError('Enter both a username and password.')
      return
    }

    setSubmitting(true)
    const header = encodeCredentials(username.trim(), password)

    try {
      const ok = await verifyCredentials(header)
      if (ok) {
        onAuthenticated(header, username.trim())
      } else {
        setError('Those credentials were not accepted. Please try again.')
      }
    } catch (err) {
      // Distinguishes "server unreachable" from "wrong password".
      setError(err?.message || 'Could not reach the server. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-sm"
      >
        <div className="border border-line bg-surface p-8 sm:p-10">
          <span className="flex h-11 w-11 items-center justify-center bg-ink">
            <Lock size={20} weight="bold" className="text-canvas" />
          </span>

          <h1 className="mt-6 font-display text-2xl font-bold text-ink">LeadDesk admin</h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Sign in to review and manage incoming leads.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
            <TextField
              name="username"
              label="Username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={submitting}
            />

            <TextField
              name="password"
              label="Password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={submitting}
            />

            {error && (
              <p
                role="alert"
                className="flex items-start gap-2 border border-danger/30 bg-danger-wash px-3 py-2.5 text-sm text-danger"
              >
                <WarningCircle size={16} weight="fill" className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 border border-ink bg-ink px-6 py-3.5 text-sm font-medium text-canvas transition-colors hover:border-gold hover:bg-gold disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <CircleNotch size={16} weight="bold" className="animate-spin" />
                  Verifying…
                </>
              ) : (
                'Sign in'
              )}
            </button>
          </form>
        </div>

        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft size={15} weight="bold" />
          Back to site
        </Link>
      </motion.div>
    </div>
  )
}
