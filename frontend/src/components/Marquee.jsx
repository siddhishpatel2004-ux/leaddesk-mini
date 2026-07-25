/**
 * Infinite horizontal marquee.
 *
 * The item list is rendered twice back-to-back and the track is translated by
 * exactly -50%, so the loop is seamless. The duplicate is aria-hidden to avoid
 * screen readers announcing everything twice. Pauses on hover (see stylesheet)
 * and holds still under reduced motion.
 */
export default function Marquee({ items, className = '' }) {
  return (
    <div className={`marquee-host relative flex overflow-hidden ${className}`}>
      {/* Fade masks at both edges so items enter/exit softly. */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-canvas to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-canvas to-transparent" />

      <div className="animate-marquee flex shrink-0 items-center gap-0">
        {items.map((item, index) => (
          <MarqueeItem key={`a-${index}`} label={item} />
        ))}
        {items.map((item, index) => (
          <MarqueeItem key={`b-${index}`} label={item} ariaHidden />
        ))}
      </div>
    </div>
  )
}

function MarqueeItem({ label, ariaHidden = false }) {
  return (
    <span
      aria-hidden={ariaHidden || undefined}
      className="flex items-center gap-8 whitespace-nowrap px-8 font-display text-lg font-medium text-ink-soft"
    >
      {label}
      <span className="text-gold" aria-hidden="true">
        ✦
      </span>
    </span>
  )
}
