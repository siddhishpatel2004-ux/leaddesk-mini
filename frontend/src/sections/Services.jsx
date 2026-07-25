import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from '@phosphor-icons/react'
import { MaskWords, RuleLabel, SoftIn, EASE } from '../components/motion/Text'

const SERVICES = [
  {
    no: '01',
    title: 'Product strategy',
    body: 'Positioning, scope, and a roadmap you can ship against — before a pixel gets drawn.',
    tags: ['Discovery', 'Roadmapping', 'Scoping'],
  },
  {
    no: '02',
    title: 'Brand & design systems',
    body: 'Identities and interface libraries that stay coherent as the team and product grow.',
    tags: ['Identity', 'Component libraries', 'Guidelines'],
  },
  {
    no: '03',
    title: 'Web & app engineering',
    body: 'Production front-ends and APIs built to be maintained, not just demoed. Typed, tested, documented.',
    tags: ['React', 'APIs', 'Infrastructure'],
  },
  {
    no: '04',
    title: 'Growth engineering',
    body: 'Instrumentation, experiments, and performance work that move the numbers that pay the bills.',
    tags: ['Analytics', 'Experiments', 'Performance'],
  },
]

/**
 * Services as an asymmetric split: the heading sticks on the left while an
 * expanding list scrolls past on the right.
 *
 * Deliberately not another card grid - the page already has bento sections,
 * and repeating the same skeleton is what makes a site feel templated. Rows
 * open on hover (pointer) and stay keyboard-operable via focus.
 */
export default function Services() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()

  return (
    <section id="services" className="scroll-mt-24 py-28 sm:py-36">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-12 lg:gap-16">
        {/* Left rail: sticks while the list scrolls. */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <RuleLabel className="text-gold">What we do</RuleLabel>

            <MaskWords
              as="h2"
              text="Whatever you're building,"
              className="mt-6 block text-[length:var(--text-display)] font-extrabold"
            />
            <h2 className="text-[length:var(--text-display)] font-extrabold">
              <span className="serif-accent text-gradient">we can build it</span>.
            </h2>

            <SoftIn delay={0.2}>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-ink-soft">
                Four disciplines, one accountable team. The people who plan it are
                the people who build it — no handoffs, no diffusion of
                responsibility.
              </p>
            </SoftIn>
          </div>
        </div>

        {/* Right: the expanding list. */}
        <ul className="lg:col-span-7">
          {SERVICES.map((service, i) => {
            const isOpen = active === i
            return (
              <motion.li
                key={service.no}
                className="border-t border-line last:border-b"
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-6% 0px' }}
                transition={{ duration: 0.65, ease: EASE, delay: i * 0.06 }}
              >
                <button
                  type="button"
                  data-cursor-hover
                  aria-expanded={isOpen}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(isOpen ? -1 : i)}
                  className="group w-full py-7 text-left"
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={`tabular font-display text-sm font-medium transition-colors duration-400 ${
                        isOpen ? 'text-gold' : 'text-ink-faint'
                      }`}
                    >
                      {service.no}
                    </span>

                    <h3
                      className={`flex-1 font-display text-2xl font-bold transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:text-[1.75rem] ${
                        isOpen ? 'translate-x-1 text-ink' : 'text-ink-soft'
                      }`}
                    >
                      {service.title}
                    </h3>

                    <ArrowUpRight
                      size={20}
                      weight="bold"
                      aria-hidden="true"
                      className={`shrink-0 transition-all duration-500 ${
                        isOpen
                          ? 'translate-x-0 -translate-y-0.5 text-gold opacity-100'
                          : 'text-ink-faint opacity-50'
                      }`}
                    />
                  </div>

                  {/* Detail panel: height animates so rows feel like they open,
                      not like content popping in. */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="detail"
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pl-10 pt-4">
                          <p className="max-w-md text-base leading-relaxed text-ink-soft">
                            {service.body}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {service.tags.map((tag) => (
                              <span
                                key={tag}
                                className="border border-line-strong px-2.5 py-1 text-xs text-ink-muted"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
