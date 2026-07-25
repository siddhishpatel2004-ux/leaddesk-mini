import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { MaskWords, RuleLabel, EASE } from '../components/motion/Text'

const STEPS = [
  {
    no: '01',
    title: 'Frame the problem',
    body: 'A short paid discovery. We pressure-test the brief, map constraints, and agree what success looks like in numbers.',
    duration: 'Week 1–2',
  },
  {
    no: '02',
    title: 'Design in the open',
    body: 'Weekly builds in a shared environment. You review real interfaces, not slide decks, and steer while it is still cheap to steer.',
    duration: 'Week 3–6',
  },
  {
    no: '03',
    title: 'Ship and hand over',
    body: 'Production launch with documentation, a component library, and your team walked through the codebase properly.',
    duration: 'Week 7+',
  },
]

/**
 * Process as a vertical timeline whose spine draws itself as you scroll.
 *
 * The third distinct structure on the page - after the sticky split (services)
 * and the bento (work) - so the eye never settles into one repeating shape.
 * Steps alternate their offset on desktop to keep the column from marching.
 */
export default function Process() {
  const scope = useRef(null)
  const reduce = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: scope,
    offset: ['start 0.75', 'end 0.6'],
  })
  // Spring smooths the raw scroll value so the line eases rather than snapping.
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 })

  return (
    <section
      id="process"
      className="relative scroll-mt-24 border-y border-line bg-surface py-28 sm:py-36"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <RuleLabel className="text-gold">How we work</RuleLabel>
          <MaskWords
            as="h2"
            text="A predictable path from"
            className="mt-6 block text-[length:var(--text-display)] font-extrabold"
          />
          <h2 className="text-[length:var(--text-display)] font-extrabold">
            <span className="serif-accent text-gradient">brief to launch</span>.
          </h2>
        </div>

        <div ref={scope} className="relative mt-20">
          {/* The spine: a static hairline with a gradient that fills on scroll. */}
          <div
            aria-hidden="true"
            className="absolute left-[19px] top-2 h-[calc(100%-1rem)] w-px bg-line sm:left-[27px]"
          >
            <motion.div
              className="h-full w-full origin-top bg-gradient-warm"
              style={reduce ? { scaleY: 1 } : { scaleY: lineScale }}
            />
          </div>

          <ol className="space-y-16 sm:space-y-20">
            {STEPS.map((step, i) => (
              <motion.li
                key={step.no}
                className="relative pl-14 sm:pl-20"
                initial={reduce ? false : { opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-12% 0px' }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                {/* Node on the spine. Fills as its step comes into view. */}
                <motion.span
                  aria-hidden="true"
                  className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center border border-line-strong bg-canvas sm:h-14 sm:w-14"
                  initial={reduce ? false : { scale: 0.7, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: '-12% 0px' }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
                >
                  <span className="tabular font-display text-sm font-bold text-gold sm:text-base">
                    {step.no}
                  </span>
                </motion.span>

                <div className={i % 2 === 1 ? 'lg:pl-16' : ''}>
                  <span className="eyebrow text-ink-muted">{step.duration}</span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-soft">
                    {step.body}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
