import { useRef } from 'react'
import { ArrowDownRight, ArrowUpRight } from '@phosphor-icons/react'
import { gsap, useGSAP } from '../lib/gsap'
import MagneticButton from '../components/MagneticButton'
import Counter from '../components/Counter'
import Aurora from '../components/Aurora'
import Marquee from '../components/Marquee'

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

/**
 * Dark editorial hero: oversized Bricolage display with a Fraunces italic
 * gradient accent, an ambient amber aurora, and an on-load line-by-line
 * reveal. A slow parallax lifts the aurora against the scroll.
 */
export default function Hero() {
  const scope = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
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
          .from('[data-hero-marquee]', { opacity: 0, duration: 0.6 }, '-=0.2')

        gsap.to('[data-hero-aurora]', {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: { trigger: scope.current, start: 'top top', end: 'bottom top', scrub: 1 },
        })
      })

      return () => mm.revert()
    },
    { scope },
  )

  return (
    <section ref={scope} className="relative overflow-hidden">
      <div data-hero-aurora className="absolute inset-0">
        <Aurora />
      </div>

      {/* Hairline grid ticks - faint Swiss structure under the aurora. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '25% 100%',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-32 sm:pt-40 lg:pt-48">
        <p data-hero-eyebrow className="eyebrow flex items-center gap-3 text-ink-muted">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-gradient-warm" />
          Digital product studio — est. 2013
        </p>

        <h1 className="mt-8 text-[length:var(--text-mega)] font-extrabold">
          <span className="block overflow-hidden">
            <span data-hero-line className="block">
              We build brands
            </span>
          </span>
          <span className="block overflow-hidden">
            <span data-hero-line className="block">
              the internet
            </span>
          </span>
          <span className="block overflow-hidden">
            <span data-hero-line className="block">
              <span className="serif-accent text-gradient">can&rsquo;t ignore</span>.
            </span>
          </span>
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <p
            data-hero-sub
            className="max-w-xl text-lg leading-relaxed text-ink-soft lg:col-span-7"
          >
            Strategy, design, and engineering under one roof. Whatever you&rsquo;re
            building, we take it from a rough idea to a product people actually
            remember.
          </p>

          <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
            <MagneticButton
              as="a"
              href="#contact"
              data-hero-cta
              className="group inline-flex items-center gap-2 bg-gradient-warm px-7 py-4 text-sm font-semibold text-[#1a1206] transition-transform"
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
              href="#work"
              className="inline-flex items-center gap-2 border border-line-strong px-7 py-4 text-sm font-medium text-ink transition-colors hover:border-gold hover:text-gold"
            >
              See our work
              <ArrowDownRight size={16} weight="bold" />
            </a>
          </div>
        </div>

        {/* Proof strip - gradient figures on a hairline grid. */}
        <dl className="mt-20 grid grid-cols-1 border-t border-line sm:mt-24 sm:grid-cols-3">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              data-hero-stat
              className="border-b border-line py-7 sm:border-b-0 sm:border-r sm:last:border-r-0 sm:pr-6 sm:[&:not(:first-child)]:pl-8"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-4xl font-extrabold text-gradient sm:text-5xl">
                  <Counter to={stat.value} suffix={stat.suffix} />
                </span>
                <span className="mt-2 block text-sm text-ink-muted">{stat.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Capability marquee closes the hero and hands off to the page. */}
      <div data-hero-marquee className="mt-20 border-y border-line py-5 sm:mt-24">
        <Marquee items={CAPABILITIES} />
      </div>
    </section>
  )
}
