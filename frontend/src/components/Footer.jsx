import { Link } from 'react-router-dom'

/**
 * Site footer.
 *
 * Carries the required attribution for the Digital Heroes training task -
 * rendered as visible body text (not muted to near-invisibility) so it reads
 * as a genuine credit line.
 */
export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-canvas">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <p className="font-display text-xl font-bold tracking-tight text-ink">
              Northbound<span className="text-gold">.</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              A digital product studio building websites, apps, and product
              experiences for teams who care about craft.
            </p>
          </div>

          {/* inline-block + vertical padding gives these utility links a
              comfortably tappable target rather than a 15px-tall hairline. */}
          <nav aria-label="Footer" className="flex gap-14">
            <div>
              <p className="eyebrow text-ink-faint">Studio</p>
              <ul className="mt-3 text-sm">
                <li>
                  <a
                    href="#services"
                    className="inline-block py-2 text-ink-soft transition-colors hover:text-gold"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#process"
                    className="inline-block py-2 text-ink-soft transition-colors hover:text-gold"
                  >
                    Process
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="inline-block py-2 text-ink-soft transition-colors hover:text-gold"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="eyebrow text-ink-faint">Internal</p>
              <ul className="mt-3 text-sm">
                <li>
                  <Link
                    to="/admin"
                    className="inline-block py-2 text-ink-soft transition-colors hover:text-gold"
                  >
                    Admin
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-7 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-ink-muted">
            &copy; {year} Northbound Studio. All rights reserved.
          </p>

          {/* Required credit line for the Digital Heroes training task. */}
          <p className="text-ink-soft">
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-2 underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-gold"
            >
              Built for Digital Heroes Training Task
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
