import { ArrowUpRight, Compass, PenNib, Code, ChartLineUp } from '@phosphor-icons/react'
import Reveal from '../components/Reveal'

const SERVICES = [
  {
    no: '01',
    icon: Compass,
    title: 'Product strategy',
    body: 'Positioning, scope, and a roadmap you can ship against — before a pixel gets drawn.',
    span: 'lg:col-span-3',
  },
  {
    no: '02',
    icon: PenNib,
    title: 'Brand & design systems',
    body: 'Identities and interface libraries that stay coherent as the team and product grow.',
    span: 'lg:col-span-3',
  },
  {
    no: '03',
    icon: Code,
    title: 'Web & app engineering',
    body: 'Production front-ends and APIs built to be maintained, not just demoed. Typed, tested, documented.',
    span: 'lg:col-span-4',
  },
  {
    no: '04',
    icon: ChartLineUp,
    title: 'Growth engineering',
    body: 'Instrumentation, experiments, and performance work that move the numbers that pay the bills.',
    span: 'lg:col-span-2',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-gold">Services / 02</p>
            <h2 className="mt-5 text-[length:var(--text-display)] font-extrabold">
              Whatever you&rsquo;re building,{' '}
              <span className="serif-accent text-gradient">we can build it</span>.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-ink-soft lg:col-span-5 lg:justify-self-end">
            Four disciplines, one accountable team. The people who plan it are the
            people who build it — no handoffs, no diffusion of responsibility.
          </p>
        </Reveal>

        {/* Bento: mixed-width cards on a 6-col grid at large sizes. */}
        <Reveal
          className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6"
          y={20}
        >
          {SERVICES.map((service) => {
            const Icon = service.icon
            return (
              <article
                key={service.no}
                data-cursor-hover
                className={`group relative overflow-hidden border border-line bg-surface p-7 transition-colors duration-500 hover:border-gold/40 sm:p-8 ${service.span}`}
              >
                {/* Gradient glow that fades in from the corner on hover. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(245,158,11,0.35) 0%, transparent 70%)',
                  }}
                />

                <div className="relative flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center border border-line-strong text-gold transition-colors duration-500 group-hover:border-gold/50">
                    <Icon size={20} weight="regular" />
                  </span>
                  <span className="tabular font-display text-sm font-medium text-ink-faint">
                    {service.no}
                  </span>
                </div>

                <h3 className="relative mt-7 font-display text-xl font-bold text-ink sm:text-2xl">
                  {service.title}
                </h3>
                <p className="relative mt-3 text-base leading-relaxed text-ink-soft">
                  {service.body}
                </p>

                <ArrowUpRight
                  size={18}
                  weight="bold"
                  aria-hidden="true"
                  className="relative mt-6 text-ink-faint transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-gold"
                />
              </article>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
