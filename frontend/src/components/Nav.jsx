import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, List, X } from '@phosphor-icons/react'
import { EASE } from './motion/Text'

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#process', label: 'Process' },
  { href: '#contact', label: 'Contact' },
]

/**
 * Sticky header with a purpose-built mobile menu.
 *
 * Phone gets a full-screen panel with large, thumb-reachable targets and its
 * own staggered entrance - not the desktop link row shrunk down. The panel
 * traps nothing and closes on Escape, on navigation, and on backdrop tap.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Escape closes the menu, and the page behind it must not scroll while open.
  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      {/* Keyboard users can jump straight past the nav. */}
      <a
        href="#main"
        className="sr-only-focusable fixed left-4 top-4 z-[60] bg-gradient-warm px-4 py-2 text-sm font-semibold text-[#1a1206]"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled && !open
            ? 'border-b border-line bg-canvas/85 backdrop-blur-md'
            : 'bg-transparent'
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
            LeadDesk Mini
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

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="group hidden items-center gap-1.5 bg-gradient-warm px-5 py-3 text-sm font-semibold text-[#1a1206] transition-opacity hover:opacity-90 sm:inline-flex"
            >
              Start a project
              <ArrowUpRight
                size={15}
                weight="bold"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            {/* Mobile trigger. Hidden from desktop, where the links are inline. */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="-mr-2 flex h-11 w-11 items-center justify-center text-ink md:hidden"
            >
              {open ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen mobile panel. */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-30 flex flex-col bg-canvas md:hidden"
            initial={reduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            {/* Warm bloom so the panel is not a flat black sheet. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 right-0 h-96 w-96 opacity-70 blur-[110px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(245,158,11,0.22) 0%, transparent 68%)',
              }}
            />

            <motion.ul
              className="relative mt-24 flex flex-col px-6"
              initial={reduce ? false : 'hidden'}
              animate="visible"
              transition={{ staggerChildren: 0.06, delayChildren: 0.08 }}
            >
              {LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  className="border-b border-line"
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-5 font-display text-3xl font-bold text-ink"
                  >
                    <span className="tabular text-xs font-medium text-gold">
                      0{i + 1}
                    </span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              className="relative mt-auto px-6 pb-10"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.32 }}
            >
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center gap-2 bg-gradient-warm px-6 py-4 text-sm font-semibold text-[#1a1206]"
              >
                Start a project
                <ArrowUpRight size={16} weight="bold" />
              </a>
              <p className="mt-5 text-sm text-ink-muted">hello@leaddeskmini.example</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
