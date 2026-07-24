import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

/**
 * Scroll-triggered reveal wrapper.
 *
 * Uses `gsap.from`, so the content's resting state is its natural, visible
 * one - if JavaScript never runs the copy is still there. The animation is
 * built inside a `matchMedia` block, so users who ask for reduced motion get
 * the static layout instead of a suppressed-but-still-running timeline.
 */
export default function Reveal({
  children,
  as: Tag = 'div',
  stagger = true,
  y = 24,
  delay = 0,
  start = 'top 85%',
  className = '',
  ...rest
}) {
  const scope = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const root = scope.current
        // Staggering the children reads as a sequence; animating the wrapper
        // itself reads as one block moving in.
        const targets = stagger ? Array.from(root.children) : root
        if (stagger && targets.length === 0) return

        gsap.from(targets, {
          opacity: 0,
          y,
          duration: 0.5,
          delay,
          // Capped per GSAP guidance: beyond ~8 items the tail feels laggy.
          stagger: stagger ? 0.08 : 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: root,
            start,
            toggleActions: 'play none none none',
          },
        })
      })

      return () => mm.revert()
    },
    { scope },
  )

  return (
    <Tag ref={scope} className={className} {...rest}>
      {children}
    </Tag>
  )
}
