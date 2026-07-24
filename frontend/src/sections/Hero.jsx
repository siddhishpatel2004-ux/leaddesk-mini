import { useRef } from 'react'
import { ArrowDown, ArrowUpRight } from '@phosphor-icons/react'
import { gsap, useGSAP } from '../lib/gsap'
import MagneticButton from '../components/MagneticButton'
import Counter from '../components/Counter'

const STATS = [
  { value: 48, suffix: '', label: 'Products shipped' },
  { value: 12, suffix: 'yr', label: 'Studio practice' },
  { value: 96, suffix: '%', label: 'Client retention' },
]

/**
 * Editorial hero: oversized display type on a generous grid, with an on-load
 * reveal rather than a scroll-triggered one (it is already in view). A slow
 * parallax drift on the oversized index numeral adds depth without moving
 * anything the user is trying to read.
 */
export default function Hero() {
  const scope = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Headline lines rise in sequence, then the supporting content.
        gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .from('[data-hero-eyebrow]', { opacity: 0, y: 16, duration: 0.5 })
          .from(
            '[data-hero-line]',
            { opacity: 0, yPercent: 110, duration: 0.9, stagger: 0.09 },
            '-=0.25',
          )
          .from('[data-hero-sub]', { opacity: 0, y: 20, duration: 0.6 }, '-=0.5')
          .from('[data-hero-cta]', { opacity: 0, y: 18, duration: 0.5, stagger: 0.08 }, '-=0.35')
          .from('[data-hero-stat]', { opacity: 0, y: 20, duration: 0.5, stagger: 0.08 }, '-=0.25')

        // Decorative numeral drifts against the scroll direction.
        gsap.to('[data-hero-numeral]', {
          yPercent: -22,
          ease: 'none',
          scrollTrigger: { trigger: scope.current, start: 'top top', end: 'bottom top', scrub: 1 },
        })
      })

      return () => mm.revert()
    },
    { scope },
  )

  return (
    <section ref={scope} className="relative overflow-hidden pt-32 sm:pt-40 lg:pt-48">
      {/* Oversized index numeral - purely decorative Swiss furniture. */}
      <span
        data-hero-numeral
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-24 select-none font-display text-[22rem] font-bold leading-none text-ink/[0.028] sm:-right-10 sm:text-[30rem]"
      >
        01
      </span>

      <div className="relative mx-auto max-w-6xl px-6">
        <p data-hero-eyebrow className="eyebrow flex items-center gap-3 text-ink-muted">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
          Digital product studio — since 2013
        </p>

        <h1 className="mt-8 text-[length:var(--text-mega)] font-bold">
          {/* Each line is clipped so the reveal reads as type rising into place. */}
          <span className="block overflow-hidden">
            <span data-hero-line className="block">
              We design and
            </span>
          </span>
          <span className="block overflow-hidden">
            <span data-hero-line className="block">
              build products
            </span>
          </span>
          <span className="block overflow-hidden">
            <span data-hero-line className="block">
              that <span className="italic text-gold">earn their keep</span>.
            </span>
          </span>
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <p
            data-hero-sub
            className="max-w-xl text-lg leading-relaxed text-ink-soft lg:col-span-7"
          >
            Strategy, design, and engineering under one roof. We partner with
            teams who would rather ship one considered thing than five rushed
            ones.
          </p>

          <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
            <MagneticButton
              as="a"
              href="#contact"
              data-hero-cta
              className="group inline-flex items-center gap-2 border border-ink bg-ink px-7 py-4 text-sm font-medium text-canvas transition-colors hover:bg-gold hover:border-gold"
            >
              Start a project
              <ArrowUpRight
                size={16}
                weight="bold"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </MagneticButton>

            <a
              data-hero-cta
              href="#services"
              className="inline-flex items-center gap-2 border border-line-strong px-7 py-4 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              What we do
              <ArrowDown size={16} weight="bold" />
            </a>
          </div>
        </div>

        {/* Proof strip - hairline-separated, Swiss column rhythm. */}
        <dl className="mt-20 grid grid-cols-1 border-t border-line sm:grid-cols-3 sm:mt-24">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              data-hero-stat
              className="border-b border-line py-7 sm:border-b-0 sm:border-r sm:last:border-r-0 sm:pr-6 sm:[&:not(:first-child)]:pl-8"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-4xl font-bold text-ink sm:text-5xl">
                  <Counter to={stat.value} suffix={stat.suffix} />
                </span>
                <span className="mt-2 block text-sm text-ink-muted">{stat.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
