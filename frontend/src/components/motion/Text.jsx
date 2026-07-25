import { motion, useReducedMotion } from 'framer-motion'

/**
 * Typographic reveals built on Framer Motion.
 *
 * These exist because a single fade-up applied to everything is the tell of a
 * templated page. Each component here reveals text a different way, so
 * headlines, eyebrows, and body copy arrive with their own character.
 *
 * Every one degrades to plain, immediately-visible text when the visitor
 * prefers reduced motion - the words are never hidden behind an animation
 * that will not play.
 */

/** Editorial easing: fast out of the gate, long settle. Used throughout. */
export const EASE = [0.16, 1, 0.3, 1]

/**
 * Reveals a headline word by word, each word rising from behind a mask.
 * `as` lets the caller keep the correct heading level.
 */
export function MaskWords({
  text,
  as: Tag = 'span',
  className = '',
  delay = 0,
  stagger = 0.055,
  duration = 0.85,
  once = true,
}) {
  const reduce = useReducedMotion()
  const words = text.split(' ')

  if (reduce) return <Tag className={className}>{text}</Tag>

  const MotionTag = motion.create(Tag)

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-12% 0px -12% 0px' }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((word, i) => (
        // Outer span is the mask; inner span does the travelling.
        <span
          key={`${word}-${i}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '110%', rotate: 3 },
              visible: { y: '0%', rotate: 0 },
            }}
            transition={{ duration, ease: EASE }}
          >
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  )
}

/**
 * Draws a short rule outward from the left, then fades the label in beside it.
 * Used for section eyebrows so they read as a deliberate mark, not a fade.
 */
export function RuleLabel({ children, className = '' }) {
  const reduce = useReducedMotion()

  if (reduce) {
    return (
      <p className={`eyebrow flex items-center gap-3 ${className}`}>
        <span className="h-px w-8 bg-gradient-warm" />
        {children}
      </p>
    )
  }

  return (
    <motion.p
      className={`eyebrow flex items-center gap-3 ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px' }}
    >
      <motion.span
        className="h-px bg-gradient-warm"
        variants={{ hidden: { width: 0 }, visible: { width: 32 } }}
        transition={{ duration: 0.7, ease: EASE }}
      />
      <motion.span
        variants={{ hidden: { opacity: 0, x: -6 }, visible: { opacity: 1, x: 0 } }}
        transition={{ duration: 0.5, ease: EASE, delay: 0.15 }}
      >
        {children}
      </motion.span>
    </motion.p>
  )
}

/**
 * Body copy that lifts in with a slight blur clearing - reads as coming into
 * focus rather than sliding up. Deliberately subtler than the headline motion
 * so the two do not compete.
 */
export function SoftIn({ children, className = '', delay = 0, y = 14 }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}
