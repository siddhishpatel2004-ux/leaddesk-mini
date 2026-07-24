import { ArrowRight } from '@phosphor-icons/react'
import Reveal from '../components/Reveal'

const SERVICES = [
  {
    no: '01',
    title: 'Product strategy',
    body: 'Positioning, scope, and a roadmap you can actually ship against — before a pixel gets drawn.',
  },
  {
    no: '02',
    title: 'Design systems',
    body: 'Interface libraries and brand systems that stay coherent as the team and the product grow.',
  },
  {
    no: '03',
    title: 'Web & app engineering',
    body: 'Production front-ends and APIs built to be maintained, not just demoed. Typed, tested, documented.',
  },
  {
    no: '04',
    title: 'Growth engineering',
    body: 'Instrumentation, experiments, and performance work that move the numbers that pay the bills.',
  },
]

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-ink-muted">Services / 02</p>
            <h2 className="mt-5 text-[length:var(--text-display)] font-bold">
              Four disciplines,
              <br />
              one accountable team.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-ink-soft lg:col-span-5 lg:justify-self-end">
            No handoffs between agencies, no diffusion of responsibility. The
            people who plan it are the people who build it.
          </p>
        </Reveal>

        {/* Hairline-separated list - Swiss editorial rhythm over card clutter. */}
        <Reveal as="ul" className="mt-16 border-t border-line" y={18}>
          {SERVICES.map((service) => (
            <li key={service.no} className="border-b border-line">
              <div
                data-cursor-hover
                className="group relative grid cursor-default gap-3 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-8"
              >
                {/* Gold wash sweeping in from the left on hover. Scaled rather
                    than sized so it animates on the compositor. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -inset-x-5 origin-left scale-x-0 bg-gold-wash transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />

                <span className="tabular relative font-display text-sm font-medium text-gold sm:col-span-1">
                  {service.no}
                </span>

                <h3 className="relative font-display text-2xl font-bold text-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 sm:col-span-4 sm:text-3xl">
                  {service.title}
                </h3>

                <p className="relative max-w-xl text-base leading-relaxed text-ink-soft sm:col-span-6">
                  {service.body}
                </p>

                <ArrowRight
                  size={20}
                  weight="bold"
                  aria-hidden="true"
                  className="relative hidden text-ink-faint transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 group-hover:text-gold sm:col-span-1 sm:block sm:justify-self-end"
                />
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
