import { useId } from 'react'
import { WarningCircle, CaretDown } from '@phosphor-icons/react'

/**
 * Shared chrome for form controls: visible label, required marker, optional
 * counter, helper text and an error slot.
 *
 * Errors render directly beneath their field (not collected at the top) and
 * are announced via role="alert". Helper text stays visible rather than living
 * in the placeholder, so the guidance survives once the user starts typing.
 */
function FieldShell({ id, label, required, error, helper, counter, children }) {
  const errorId = `${id}-error`
  const helperId = `${id}-helper`

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm font-medium text-ink">
          {label}
          {required && (
            <span className="ml-1 text-gold" aria-hidden="true">
              *
            </span>
          )}
        </label>
        {counter && (
          <span className="tabular text-xs text-ink-faint" aria-hidden="true">
            {counter}
          </span>
        )}
      </div>

      <div className="mt-2">{children}</div>

      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-2 flex items-start gap-1.5 text-sm text-danger"
        >
          <WarningCircle size={16} weight="fill" className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p id={helperId} className="mt-2 text-sm text-ink-muted">
          {helper}
        </p>
      ) : null}
    </div>
  )
}

/** Shared input styling: sharp Swiss edges, gold focus, red invalid state. */
function controlClasses(hasError) {
  return [
    'w-full bg-surface px-4 py-3 text-base text-ink',
    'border transition-colors duration-150',
    'placeholder:text-ink-faint',
    'focus:outline-none focus-visible:outline-none',
    hasError
      ? 'border-danger focus:border-danger focus:ring-2 focus:ring-danger/20'
      : 'border-line-strong hover:border-ink-faint focus:border-gold focus:ring-2 focus:ring-gold/20',
  ].join(' ')
}

/** Wires aria-describedby to whichever message is currently rendered. */
function describedBy(id, error, helper) {
  if (error) return `${id}-error`
  if (helper) return `${id}-helper`
  return undefined
}

export function TextField({ label, error, helper, required, ...props }) {
  const id = useId()
  return (
    <FieldShell id={id} label={label} required={required} error={error} helper={helper}>
      <input
        id={id}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy(id, error, helper)}
        className={controlClasses(Boolean(error))}
        {...props}
      />
    </FieldShell>
  )
}

export function TextAreaField({
  label,
  error,
  helper,
  required,
  value = '',
  maxLength,
  ...props
}) {
  const id = useId()
  return (
    <FieldShell
      id={id}
      label={label}
      required={required}
      error={error}
      helper={helper}
      counter={maxLength ? `${value.length}/${maxLength}` : undefined}
    >
      <textarea
        id={id}
        value={value}
        maxLength={maxLength}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy(id, error, helper)}
        className={`${controlClasses(Boolean(error))} min-h-[7.5rem] resize-y`}
        {...props}
      />
    </FieldShell>
  )
}

export function SelectField({
  label,
  error,
  helper,
  required,
  options,
  placeholder,
  ...props
}) {
  const id = useId()
  return (
    <FieldShell id={id} label={label} required={required} error={error} helper={helper}>
      <div className="relative">
        <select
          id={id}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy(id, error, helper)}
          className={`${controlClasses(Boolean(error))} appearance-none pr-11`}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <CaretDown
          size={16}
          weight="bold"
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-muted"
        />
      </div>
    </FieldShell>
  )
}
