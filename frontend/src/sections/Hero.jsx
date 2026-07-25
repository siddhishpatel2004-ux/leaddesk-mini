import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from '@phosphor-icons/react'
import MagneticButton from '../components/MagneticButton'
import Counter from '../components/Counter'
import Aurora from '../components/Aurora'
import Marquee from '../components/Marquee'
import { EASE } from '../components/motion/Text'

const STATS = [
  { value: 48, suffix: '', label: 'Products shipped' },
  { value: 12, suffix: 'yr', label: 'Studio practice' },
  { value: 96, suffix: '%', label: 'Client retention' },
]

const CAPABILITIES = [
  'Product Strategy',
  'Brand Identity',
  'UX / UI Design',
  'Web Engineering',
  'Design Systems',
  'Growth & Analytics',
  'Motion Design',
]

/** Headline lines. Each is masked and rises on its own beat. */
const LINES = [
  { text: 'We build brands', accent: false },
  { text: 'the internet', accent: false },
  { text: "can't ignore", accent: true },
]

/**
 * Dark editorial hero.
 *
 * The load sequence is choreographed by hand rather than applying one reveal
 * to everything: the eyebrow's rule draws out, headline lines rise from behind
 * masks on a stagger, then the supporting copy clears a slight blur, and the
 * proof strip counts up last. Scroll drives a gentle parallax on the aurora
 * and a fade on the headline block, so leaving the hero feels intentional.
 */
export default function Hero() {
  const scope = useRef(null)
  const reduce = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: scope,
    offset: ['start start', 'end start'],
  })

  // Depth: the aurora drifts down while the content lifts away slightly.
  const auroraY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-6%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25])

  return (
    <section ref={scope} className="relative overflow-hidden">
      <motion.div
        className="absolute inset-0"
        style={reduce ? undefined : { y: auroraY }}
      >
        <Aurora />
      </motion.div>

      {/* Hairline grid ticks - faint Swiss structure under the aurora. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '25% 100%',
        }}
      />

      <motion.div
        className="relative mx-auto max-w-6xl px-6 pt-32 sm:pt-40 lg:pt-48"
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        {/* Eyebrow: rule draws out, then the label arrives. */}
        <motion.p
          className="eyebrow flex items-center gap-3 text-ink-muted"
          initial={reduce ? false : 'hidden'}
          animate="visible"
        >
          <motion.span
            className="h-px bg-gradient-warm"
            variants={{ hidden: { width: 0 }, visible: { width: 32 } }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
          />
          <motion.span
            variants={{ hidden: { opacity: 0, x: -8 }, visible: { opacity: 1, x: 0 } }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.35 }}
          >
            Digital product studio — est. 2013
          </motion.span>
        </motion.p>

        <h1 className="mt-8 text-[length:var(--text-mega)] font-extrabold">
          {LINES.map((line, i) => (
            <span key={line.text} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={reduce ? false : { y: '112%', rotate: 2 }}
                animate={{ y: '0%', rotate: 0 }}
                transition={{ duration: 1, ease: EASE, delay: 0.4 + i * 0.11 }}
              >
                {line.accent ? (
                  <>
                    <span className="serif-accent text-gradient">{line.text}</span>.
                  </>
                ) : (
                  line.text
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <motion.p
            className="max-w-xl text-lg leading-relaxed text-ink-soft lg:col-span-7"
            initial={reduce ? false : { opacity: 0, y: 18, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.85 }}
          >
            Strategy, design, and engineering under one roof. Whatever you&rsquo;re
            building, we take it from a rough idea to a product people actually
            remember.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end"
            initial={reduce ? false : 'hidden'}
            animate="visible"
            transition={{ staggerChildren: 0.09, delayChildren: 1 }}
          >
            <motion.span
              variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <MagneticButton
                as="a"
                href="#contact"
                className="group inline-flex items-center gap-2 bg-gradient-warm px-7 py-4 text-sm font-semibold text-[#1a1206]"
              >
                Start a project
                <ArrowUpRight
                  size={16}
                  weight="bold"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </MagneticButton>
            </motion.span>

            <motion.a
              href="#work"
              className="inline-flex items-center gap-2 border border-line-strong px-7 py-4 text-sm font-medium text-ink transition-colors hover:border-gold hover:text-gold"
              variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              See our work
              <ArrowDownRight size={16} weight="bold" />
            </motion.a>
          </motion.div>
        </div>

        {/* Proof strip. The rule above each figure draws in, then it counts. */}
        <motion.dl
          className="mt-20 grid grid-cols-1 border-t border-line sm:mt-24 sm:grid-cols-3"
          initial={reduce ? false : 'hidden'}
          animate="visible"
          transition={{ staggerChildren: 0.1, delayChildren: 1.15 }}
        >
          {STATS.map((stat) => (
            <motion.div
              key={stat.label}
              className="border-b border-line py-7 sm:border-b-0 sm:border-r sm:last:border-r-0 sm:pr-6 sm:[&:not(:first-child)]:pl-8"
              variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-4xl font-extrabold text-gradient sm:text-5xl">
                  <Counter to={stat.value} suffix={stat.suffix} />
                </span>
                <span className="mt-2 block text-sm text-ink-muted">{stat.label}</span>
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </motion.div>

      {/* Capability marquee closes the hero and hands off to the page. */}
      <motion.div
        className="mt-20 border-y border-line py-5 sm:mt-24"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: 1.4 }}
      >
        <Marquee items={CAPABILITIES} />
      </motion.div>
    </section>
  )
}
