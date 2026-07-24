import { CaretDown, Tray } from '@phosphor-icons/react'
import { LEAD_STATUSES, STATUS_STYLES } from '../../lib/constants'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

/** Inline status control. Uses a native select for keyboard/AT support. */
function StatusSelect({ lead, onChange, pending }) {
  const style = STATUS_STYLES[lead.status] ?? STATUS_STYLES.NEW

  return (
    <div className="relative inline-block">
      <select
        aria-label={`Status for ${lead.name}`}
        value={lead.status}
        disabled={pending}
        onChange={(event) => onChange(lead.id, event.target.value)}
        className={`tabular appearance-none border py-1.5 pl-3 pr-8 text-xs font-medium transition-opacity focus:outline-none ${style.chip} ${
          pending ? 'opacity-50' : 'cursor-pointer'
        }`}
      >
        {LEAD_STATUSES.map((status) => (
          <option key={status.value} value={status.value}>
            {status.label}
          </option>
        ))}
      </select>
      <CaretDown
        size={11}
        weight="bold"
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 opacity-60"
      />
    </div>
  )
}

/** Skeleton rows sized to the real content, so nothing shifts on load. */
function LoadingRows() {
  return (
    <>
      {Array.from({ length: 4 }).map((_, index) => (
        <tr key={index} className="border-b border-line">
          <td colSpan={5} className="px-5 py-5">
            <div className="h-4 w-full animate-pulse bg-elevated" />
          </td>
        </tr>
      ))}
    </>
  )
}

function EmptyState({ filtered }) {
  return (
    <div className="flex flex-col items-center px-6 py-20 text-center">
      <span className="flex h-12 w-12 items-center justify-center bg-elevated">
        <Tray size={22} weight="bold" className="text-ink-faint" />
      </span>
      <p className="mt-5 font-display text-lg font-bold text-ink">
        {filtered ? 'No leads match your filters' : 'No leads yet'}
      </p>
      <p className="mt-2 max-w-xs text-sm text-ink-muted">
        {filtered
          ? 'Try a different search term or clear the status filter.'
          : 'Submissions from the landing page form will appear here.'}
      </p>
    </div>
  )
}

export default function LeadsTable({ leads, loading, filtered, pendingId, onStatusChange }) {
  if (!loading && leads.length === 0) {
    return (
      <div className="border border-line bg-surface">
        <EmptyState filtered={filtered} />
      </div>
    )
  }

  return (
    <div className="border border-line bg-surface">
      {/* Desktop: full table. Scrolls inside its own container so the page
          body never scrolls sideways. */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[52rem] text-left">
          <thead>
            <tr className="border-b border-line">
              {['Contact', 'Budget', 'Project details', 'Status', 'Received'].map((heading) => (
                <th key={heading} scope="col" className="eyebrow px-5 py-4 text-ink-faint">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <LoadingRows />
            ) : (
              leads.map((lead) => (
                <tr
                  key={lead.id}
                  className="border-b border-line last:border-b-0 transition-colors hover:bg-canvas"
                >
                  <td className="px-5 py-5 align-top">
                    <p className="font-medium text-ink">{lead.name}</p>
                    <a
                      href={`mailto:${lead.email}`}
                      className="text-sm text-ink-muted transition-colors hover:text-gold"
                    >
                      {lead.email}
                    </a>
                  </td>
                  <td className="tabular whitespace-nowrap px-5 py-5 align-top text-sm text-ink-soft">
                    {lead.budgetRangeLabel}
                  </td>
                  <td className="max-w-md px-5 py-5 align-top text-sm leading-relaxed text-ink-soft">
                    {lead.message}
                  </td>
                  <td className="px-5 py-5 align-top">
                    <StatusSelect
                      lead={lead}
                      onChange={onStatusChange}
                      pending={pendingId === lead.id}
                    />
                  </td>
                  <td className="tabular whitespace-nowrap px-5 py-5 align-top text-sm text-ink-muted">
                    {formatDate(lead.createdAt)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile: stacked cards - a 5-column table is unusable at 375px. */}
      <ul className="divide-y divide-line md:hidden">
        {loading
          ? Array.from({ length: 3 }).map((_, index) => (
              <li key={index} className="p-5">
                <div className="h-20 w-full animate-pulse bg-elevated" />
              </li>
            ))
          : leads.map((lead) => (
              <li key={lead.id} className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-medium text-ink">{lead.name}</p>
                    <a
                      href={`mailto:${lead.email}`}
                      className="block truncate text-sm text-ink-muted"
                    >
                      {lead.email}
                    </a>
                  </div>
                  <StatusSelect
                    lead={lead}
                    onChange={onStatusChange}
                    pending={pendingId === lead.id}
                  />
                </div>

                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{lead.message}</p>

                <div className="tabular mt-4 flex items-center gap-3 text-xs text-ink-muted">
                  <span>{lead.budgetRangeLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{formatDate(lead.createdAt)}</span>
                </div>
              </li>
            ))}
      </ul>
    </div>
  )
}
