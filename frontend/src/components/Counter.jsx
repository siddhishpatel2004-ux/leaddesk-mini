import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

/**
 * Stat number that counts up once when scrolled into view.
 *
 * Renders the final value in the markup, so the real figure is what's present
 * without JS or under reduced motion; the tween only replaces it while
 * counting. Text is written straight to the node rather than through state to
 * avoid a re-render on every frame.
 */
export default function Counter({ to, prefix = '', suffix = '', className = '' }) {
  const ref = useRef(null)
  const finalText = `${prefix}${to}${suffix}`

  useGSAP(
    () => {
      const el = ref.current
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const value = { current: 0 }
        gsap.to(value, {
          current: to,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(value.current)}${suffix}`
          },
          onComplete: () => {
            el.textContent = finalText
          },
          onInterrupt: () => {
            el.textContent = finalText
          },
        })

        // Whatever tears this down - unmount, media-query flip, a tween killed
        // mid-count - the real figure is what gets left on screen. A stranded
        // "0" would be a wrong number, not merely a missing animation.
        return () => {
          el.textContent = finalText
        }
      })

      return () => mm.revert()
    },
    { scope: ref, dependencies: [to, prefix, suffix] },
  )

  return (
    <span ref={ref} className={`tabular ${className}`}>
      {finalText}
    </span>
  )
}
