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
    <section id="process" className="scroll-mt-24 border-t border-line bg-elevated py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="eyebrow text-ink-muted">Process / 03</p>
          <h2 className="mt-5 max-w-2xl text-[length:var(--text-display)] font-bold">
            A predictable path from brief to launch.
          </h2>
        </Reveal>

        <Reveal className="mt-16 grid gap-px border border-line bg-line sm:grid-cols-3" y={18}>
          {STEPS.map((step) => (
            <article
              key={step.no}
              data-cursor-hover
              className="group relative flex flex-col bg-canvas p-8 transition-colors duration-400 hover:bg-gold-wash sm:p-9"
            >
              {/* Gold rule that draws across the top edge on hover. */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />

              <div className="flex items-baseline justify-between">
                <span className="tabular font-display text-5xl font-bold text-line-strong transition-colors duration-400 group-hover:text-gold/40">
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
