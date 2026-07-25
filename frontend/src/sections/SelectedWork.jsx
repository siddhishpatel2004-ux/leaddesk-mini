import { ArrowUpRight } from '@phosphor-icons/react'
import Reveal from '../components/Reveal'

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
    image: '/work/meridian.jpg',
    span: 'lg:col-span-4',
  },
  {
    title: 'Atlas Commerce',
    category: 'Retail · Replatform',
    year: '2025',
    image: '/work/atlas.jpg',
    span: 'lg:col-span-2',
  },
  {
    title: 'Lumen Health',
    category: 'Healthcare · Mobile App',
    year: '2024',
    image: '/work/lumen.jpg',
    span: 'lg:col-span-2',
  },
  {
    title: 'Vantage',
    category: 'B2B SaaS · Brand & Site',
    year: '2024',
    image: '/work/vantage.jpg',
    span: 'lg:col-span-4',
  },
]

function ProjectCard({ project }) {
  return (
    <a
      href="#contact"
      data-cursor-hover
      className={`group relative block overflow-hidden border border-line bg-surface ${project.span}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} — ${project.category}`}
          loading="lazy"
          className="h-full w-full object-cover grayscale-[0.2] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
        />

        {/* Warm gradient that unifies the imagery and keeps text legible. */}
        <span
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(11,10,9,0.92) 0%, rgba(11,10,9,0.35) 45%, rgba(234,88,12,0.10) 100%)',
          }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'linear-gradient(to top, rgba(234,88,12,0.28) 0%, transparent 55%)',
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
    </a>
  )
}

export default function SelectedWork() {
  return (
    <section id="work" className="scroll-mt-24 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-gold">Selected work / 03</p>
            <h2 className="mt-5 max-w-2xl text-[length:var(--text-display)] font-extrabold">
              A few things we&rsquo;re{' '}
              <span className="serif-accent text-gradient">proud of</span>.
            </h2>
          </div>
          <a
            href="#contact"
            className="link-wipe inline-flex items-center gap-2 pb-1 text-sm font-medium text-ink transition-colors hover:text-gold"
          >
            Start your project
            <ArrowUpRight size={15} weight="bold" />
          </a>
        </Reveal>

        <Reveal
          className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6"
          y={22}
        >
          {PROJECTS.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
