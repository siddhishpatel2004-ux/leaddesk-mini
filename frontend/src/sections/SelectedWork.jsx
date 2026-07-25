import { ArrowUpRight } from '@phosphor-icons/react'
import TiltCard from '../components/motion/TiltCard'
import { MaskWords, RuleLabel, SoftIn } from '../components/motion/Text'

/**
 * Fictional case studies for the studio showcase. Each pairs a warm-toned
 * photograph with a project label; a consistent gradient overlay ties the
 * varied imagery back to the brand palette.
 */
const PROJECTS = [
  {
    title: 'Meridian',
    category: 'Fintech · Product & Platform',
    year: '2025',
    image: '/work/meridian.svg',
    span: 'lg:col-span-4',
  },
  {
    title: 'Atlas Commerce',
    category: 'Retail · Replatform',
    year: '2025',
    image: '/work/atlas.svg',
    span: 'lg:col-span-2',
  },
  {
    title: 'Lumen Health',
    category: 'Healthcare · Mobile App',
    year: '2024',
    image: '/work/lumen.svg',
    span: 'lg:col-span-2',
  },
  {
    title: 'Vantage',
    category: 'B2B SaaS · Brand & Site',
    year: '2024',
    image: '/work/vantage.svg',
    span: 'lg:col-span-4',
  },
]

function ProjectCard({ project, index }) {
  return (
    <TiltCard
      as="a"
      href="#contact"
      index={index}
      maxTilt={3.5}
      data-cursor-hover
      className={`group block overflow-hidden border border-line bg-surface ${project.span}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        {/* The panel is generated art, not a photo, so it needs only a slow
            push-in on hover - no grayscale correction or heavy masking. */}
        <img
          src={project.image}
          alt={`${project.title} — abstract ${project.category} case study panel`}
          loading="lazy"
          width="1200"
          height="750"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />

        {/* Legibility scrim: only as dark as the caption actually needs. */}
        <span
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(11,10,9,0.90) 8%, rgba(11,10,9,0.30) 42%, transparent 72%)',
          }}
        />
        {/* Warmth blooms up from the base on hover. */}
        <span
          aria-hidden="true"
          className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          style={{
            background:
              'linear-gradient(to top, rgba(234,88,12,0.30) 0%, transparent 58%)',
          }}
        />
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 sm:p-7">
        <div>
          <p className="eyebrow text-gold">{project.category}</p>
          <h3 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
            {project.title}
          </h3>
        </div>

        <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-ink/20 bg-canvas/40 text-ink backdrop-blur-sm transition-all duration-500 group-hover:border-gold group-hover:bg-gradient-warm group-hover:text-[#1a1206]">
          <ArrowUpRight
            size={18}
            weight="bold"
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>

      <span className="absolute right-6 top-6 tabular border border-white/10 bg-black/40 px-2.5 py-1 text-xs font-medium text-ink backdrop-blur-sm sm:right-7 sm:top-7">
        {project.year}
      </span>
    </TiltCard>
  )
}

export default function SelectedWork() {
  return (
    <section id="work" className="scroll-mt-24 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        {/* Heading sits right-of-centre here, against the left-aligned
            headings elsewhere, so the page does not march down one axis. */}
        <div className="flex flex-wrap items-end justify-between gap-6 lg:justify-end lg:text-right">
          <div className="lg:max-w-xl">
            <RuleLabel className="text-gold lg:justify-end">Selected work</RuleLabel>
            <MaskWords
              as="h2"
              text="A few things"
              className="mt-6 block text-[length:var(--text-display)] font-extrabold"
            />
            <h2 className="text-[length:var(--text-display)] font-extrabold">
              we&rsquo;re <span className="serif-accent text-gradient">proud of</span>.
            </h2>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        <SoftIn delay={0.1}>
          <a
            href="#contact"
            className="link-wipe mt-10 inline-flex items-center gap-2 pb-1 text-sm font-medium text-ink transition-colors hover:text-gold"
          >
            Start your project
            <ArrowUpRight size={15} weight="bold" />
          </a>
        </SoftIn>
      </div>
    </section>
  )
}
