import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { EASE } from '../components/motion/Text'

/**
 * A full-bleed statement between the work and the process.
 *
 * Deliberately breaks the page's rhythm: no eyebrow, no grid, no cards - just
 * one large claim, revealed a word at a time as it scrolls through. Each word
 * brightens from muted to full as the section crosses the viewport, so reading
 * it feels like the sentence is being spoken rather than faded in.
 */
const WORDS =
  'Most agencies sell you hours. We sell you a product that still makes sense two years from now.'.split(
    ' ',
  )

export default function Manifesto() {
  const scope = useRef(null)
  const reduce = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: scope,
    offset: ['start 0.85', 'end 0.4'],
  })

  return (
    <section
      ref={scope}
      className="relative overflow-hidden border-y border-line py-28 sm:py-40"
    >
      {/* A single wide bloom behind the text, tied to the section. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[52rem] -translate-x-1/2 -translate-y-1/2 opacity-60 blur-[130px]"
        style={{
          background:
            'radial-gradient(ellipse, rgba(245,158,11,0.20) 0%, rgba(234,88,12,0.08) 45%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-5xl px-6">
        {/* The visible text is split into per-word spans for the brightening
            effect, which destroys the natural word breaks for assistive tech
            and text selection. The real sentence is exposed via aria-label and
            the pieces are hidden from the accessibility tree. */}
        <p
          className="font-display text-[clamp(1.75rem,4.4vw,3.5rem)] font-bold leading-[1.18]"
          aria-label={WORDS.join(' ')}
        >
          {WORDS.map((word, i) => (
            <Word
              key={`${word}-${i}`}
              word={word}
              index={i}
              total={WORDS.length}
              progress={scrollYProgress}
              reduce={reduce}
            />
          ))}
        </p>

        <motion.p
          className="mt-10 max-w-lg text-base leading-relaxed text-ink-muted"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          We keep the team small and the scope honest. You work with the people
          doing the work — not an account manager relaying messages.
        </motion.p>
      </div>
    </section>
  )
}

/** One word, brightening as the section scrolls past. */
function Word({ word, index, total, progress, reduce }) {
  // Each word owns a slice of the scroll range, with a little overlap so the
  // sentence brightens as a wave rather than in discrete steps.
  const start = index / total
  const end = Math.min(1, start + 1.6 / total)

  const opacity = useTransform(progress, [start, end], [0.16, 1])

  // A real space follows each word so selecting/copying the sentence yields
  // readable text; the parent's aria-label covers assistive tech.
  if (reduce) {
    return (
      <span aria-hidden="true" className="inline-block">
        {word}&nbsp;
      </span>
    )
  }

  return (
    <motion.span aria-hidden="true" className="inline-block" style={{ opacity }}>
      {word}&nbsp;
    </motion.span>
  )
}
