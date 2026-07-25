import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@phosphor-icons/react'

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#process', label: 'Process' },
  { href: '#contact', label: 'Contact' },
]

/**
 * Sticky header. Gains a hairline rule and solid background once the page
 * scrolls, so it separates from content without a permanent heavy chrome.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Keyboard users can jump straight past the nav. */}
      <a
        href="#main"
        className="sr-only-focusable fixed left-4 top-4 z-50 bg-ink px-4 py-2 text-sm text-canvas"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled ? 'border-b border-line bg-canvas/90 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:h-20"
        >
          {/* Negative margin keeps the visual position while the padding
              grows the tap area to the 44px minimum. */}
          <Link
            to="/"
            className="-my-2 py-2 font-display text-lg font-bold tracking-tight text-ink sm:text-xl"
          >
            Northbound
            <span className="text-gold">.</span>
          </Link>

          <div className="hidden items-center gap-9 md:flex">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="link-wipe -my-3 py-3 text-sm text-ink-soft transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 bg-gradient-warm px-4 py-3 text-sm font-semibold text-[#1a1206] transition-opacity hover:opacity-90 sm:px-5"
          >
            Start a project
            <ArrowUpRight
              size={15}
              weight="bold"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </nav>
      </header>
    </>
  )
}
