import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, CheckCircle, CircleNotch, WarningCircle } from '@phosphor-icons/react'
import { TextField, TextAreaField, SelectField } from '../components/ui/Field'
import { MaskWords, RuleLabel, SoftIn } from '../components/motion/Text'
import { BUDGET_RANGES, FIELD_LIMITS } from '../lib/constants'
import { validateField, validateForm } from '../lib/validation'
import { submitLead, ApiError } from '../lib/api'

const EMPTY = { name: '', email: '', budgetRange: '', message: '' }

export default function LeadForm() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  // Only show a field's error once the user has left it, so we aren't
  // scolding them mid-keystroke on a field they're still filling in.
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [formError, setFormError] = useState(null)

  const formRef = useRef(null)
  const reduceMotion = useReducedMotion()

  const setField = (field) => (event) => {
    const { value } = event.target
    setValues((prev) => ({ ...prev, [field]: value }))
    // Once a field is showing an error, re-validate live so the message clears
    // the moment it's fixed rather than making them blur again to find out.
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }))
    }
  }

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors((prev) => ({ ...prev, [field]: validateField(field, values[field]) }))
  }

  /** Moves focus to the first field that failed, per WCAG focus management. */
  const focusFirstInvalid = (fieldErrors) => {
    const first = ['name', 'email', 'budgetRange', 'message'].find((f) => fieldErrors[f])
    if (!first || !formRef.current) return
    formRef.current
      .querySelector(`[name="${first}"]`)
      ?.focus({ preventScroll: false })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setFormError(null)

    const fieldErrors = validateForm(values)
    setTouched({ name: true, email: true, budgetRange: true, message: true })
    setErrors(fieldErrors)

    if (Object.keys(fieldErrors).length > 0) {
      focusFirstInvalid(fieldErrors)
      return
    }

    setStatus('submitting')
    try {
      await submitLead({
        name: values.name.trim(),
        email: values.email.trim(),
        budgetRange: values.budgetRange,
        message: values.message.trim(),
      })
      setStatus('success')
      setValues(EMPTY)
      setTouched({})
    } catch (error) {
      setStatus('error')
      // Surface server-side field errors against the right inputs, so a rule
      // the client missed still lands where the user can act on it.
      if (error instanceof ApiError && error.fieldErrors) {
        setErrors(error.fieldErrors)
        setTouched({ name: true, email: true, budgetRange: true, message: true })
        focusFirstInvalid(error.fieldErrors)
        setFormError('Please correct the highlighted fields and try again.')
      } else {
        setFormError(
          error instanceof ApiError
            ? error.message
            : 'Something went wrong. Please try again.',
        )
      }
    }
  }

  const shownError = (field) => (touched[field] ? errors[field] : undefined)
  const submitting = status === 'submitting'

  return (
    <section id="contact" className="scroll-mt-24 border-t border-line py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6 overflow-hidden">
        <div className="grid min-w-0 gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Pitch column */}
          <div className="lg:col-span-5 min-w-0">
            <RuleLabel className="text-gold">Get in touch</RuleLabel>

            <MaskWords
              as="h2"
              text="Tell us about"
              className="mt-6 block text-[length:var(--text-display)] font-extrabold"
            />
            <h2 className="text-[length:var(--text-display)] font-extrabold">
              your <span className="serif-accent text-gradient">project</span>.
            </h2>

            <SoftIn delay={0.15}>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
                Share a little about what you are building and the budget you have
                in mind. We reply to every enquiry within two business days.
              </p>

              <dl className="mt-10 space-y-5 border-t border-line pt-8">
                <div className="flex gap-4">
                  <dt className="eyebrow w-28 shrink-0 pt-1 text-ink-faint">Email</dt>
                  <dd className="text-ink-soft">studio@northbound.example</dd>
                </div>
                <div className="flex gap-4">
                  <dt className="eyebrow w-28 shrink-0 pt-1 text-ink-faint">Response</dt>
                  <dd className="text-ink-soft">Within 2 business days</dd>
                </div>
                <div className="flex gap-4">
                  <dt className="eyebrow w-28 shrink-0 pt-1 text-ink-faint">Engagements</dt>
                  <dd className="text-ink-soft">Project or retainer</dd>
                </div>
              </dl>
            </SoftIn>
          </div>

          {/* Form column */}
          <div className="lg:col-span-7 min-w-0">
            <div className="mx-auto w-full max-w-2xl border border-line bg-surface p-7 sm:p-10">
              <AnimatePresence mode="wait" initial={false}>
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="py-8 text-center"
                  >
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success-wash">
                      <CheckCircle size={30} weight="fill" className="text-success" />
                    </span>
                    <h3 className="mt-6 font-display text-2xl font-bold text-ink">
                      Enquiry received
                    </h3>
                    <p className="mx-auto mt-3 max-w-sm text-base leading-relaxed text-ink-soft">
                      Thanks — your project details are with us. Expect a reply
                      within two business days.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="mt-8 border border-line-strong px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
                    >
                      Send another enquiry
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    ref={formRef}
                    onSubmit={handleSubmit}
                    noValidate
                    initial={reduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <div className="grid gap-6 sm:grid-cols-2">
                      <TextField
                        name="name"
                        label="Name"
                        required
                        type="text"
                        autoComplete="name"
                        maxLength={FIELD_LIMITS.name.max}
                        placeholder="Jane Okafor"
                        value={values.name}
                        onChange={setField('name')}
                        onBlur={handleBlur('name')}
                        error={shownError('name')}
                        disabled={submitting}
                      />

                      <TextField
                        name="email"
                        label="Email"
                        required
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        maxLength={FIELD_LIMITS.email.max}
                        placeholder="jane@company.com"
                        value={values.email}
                        onChange={setField('email')}
                        onBlur={handleBlur('email')}
                        error={shownError('email')}
                        disabled={submitting}
                      />
                    </div>

                    <SelectField
                      name="budgetRange"
                      label="Budget range"
                      required
                      options={BUDGET_RANGES}
                      placeholder="Select a range"
                      helper="Ballpark is fine — it helps us scope realistically."
                      value={values.budgetRange}
                      onChange={setField('budgetRange')}
                      onBlur={handleBlur('budgetRange')}
                      error={shownError('budgetRange')}
                      disabled={submitting}
                    />

                    <TextAreaField
                      name="message"
                      label="Project details"
                      required
                      rows={5}
                      maxLength={FIELD_LIMITS.message.max}
                      placeholder="What are you building, who is it for, and what does success look like?"
                      helper={`At least ${FIELD_LIMITS.message.min} characters.`}
                      value={values.message}
                      onChange={setField('message')}
                      onBlur={handleBlur('message')}
                      error={shownError('message')}
                      disabled={submitting}
                    />

                    {/* Form-level failure (network, server) announced politely. */}
                    <AnimatePresence>
                      {formError && (
                        <motion.p
                          role="alert"
                          initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="flex items-start gap-2 border border-danger/30 bg-danger-wash px-4 py-3 text-sm text-danger"
                        >
                          <WarningCircle size={17} weight="fill" className="mt-0.5 shrink-0" />
                          <span>{formError}</span>
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                      <p className="order-2 text-xs text-ink-muted sm:order-1">
                        <span className="text-gold">*</span> Required fields
                      </p>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="group order-1 inline-flex items-center justify-center gap-2 bg-gradient-warm px-8 py-4 text-sm font-semibold text-[#1a1206] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:order-2"
                      >
                        {submitting ? (
                          <>
                            <CircleNotch size={16} weight="bold" className="animate-spin" />
                            Sending…
                          </>
                        ) : (
                          <>
                            Send enquiry
                            <ArrowUpRight
                              size={16}
                              weight="bold"
                              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </>
                        )}
                      </button>
                    </div>

                    {/* Screen-reader-only status channel for async state. */}
                    <p aria-live="polite" className="sr-only">
                      {submitting ? 'Submitting your enquiry' : ''}
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
