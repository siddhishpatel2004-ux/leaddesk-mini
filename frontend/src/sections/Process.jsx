import Reveal from '../components/Reveal'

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

export default function Process() {
  return (
    <section
      id="process"
      className="relative scroll-mt-24 border-y border-line bg-surface py-28 sm:py-36"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="eyebrow text-gold">Process / 04</p>
          <h2 className="mt-5 max-w-2xl text-[length:var(--text-display)] font-extrabold">
            A predictable path from{' '}
            <span className="serif-accent text-gradient">brief to launch</span>.
          </h2>
        </Reveal>

        <Reveal className="mt-16 grid gap-4 sm:grid-cols-3" y={20}>
          {STEPS.map((step) => (
            <article
              key={step.no}
              data-cursor-hover
              className="group relative flex flex-col overflow-hidden border border-line bg-canvas p-8 transition-colors duration-500 hover:border-gold/40 sm:p-9"
            >
              {/* Gradient rule that draws across the top edge on hover. */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-warm transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />

              <div className="flex items-baseline justify-between">
                <span className="tabular font-display text-5xl font-extrabold text-ink-faint transition-colors duration-500 group-hover:text-gold">
                  {step.no}
                </span>
                <span className="eyebrow text-gold">{step.duration}</span>
              </div>

              <h3 className="mt-8 font-display text-xl font-bold text-ink">{step.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">{step.body}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
