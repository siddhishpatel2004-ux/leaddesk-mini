import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

/**
 * Soft ambient light that trails the pointer.
 *
 * Sits behind all content and is purely decorative. It follows with a long
 * ease so it reads as light spilling across the page rather than a cursor
 * attachment. Skipped entirely on touch/coarse pointers (nothing to follow)
 * and under reduced-motion.
 */
export default function CursorGlow() {
  const ref = useRef(null)

  useGSAP(() => {
    const el = ref.current
    if (!el) return

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const wantsMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    if (!canHover || !wantsMotion) return

    gsap.set(el, { xPercent: -50, yPercent: -50 })

    // Long duration = the light lags well behind the pointer, which is what
    // makes it feel atmospheric instead of attached.
    const xTo = gsap.quickTo(el, 'x', { duration: 1.1, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 1.1, ease: 'power3.out' })

    let revealed = false
    const onMove = (event) => {
      if (!revealed) {
        // Jump to the first known position rather than sweeping in from 0,0.
        gsap.set(el, { x: event.clientX, y: event.clientY })
        gsap.to(el, { opacity: 1, duration: 0.9, ease: 'power2.out' })
        revealed = true
        return
      }
      xTo(event.clientX)
      yTo(event.clientY)
    }

    const onLeave = () => gsap.to(el, { opacity: 0, duration: 0.5 })
    const onEnter = () => gsap.to(el, { opacity: 1, duration: 0.5 })

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    document.addEventListener('pointerenter', onEnter)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('pointerenter', onEnter)
    }
  })

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 h-[38rem] w-[38rem] opacity-0 will-change-transform"
      style={{
        background:
          'radial-gradient(circle, rgba(251,191,36,0.12) 0%, rgba(245,158,11,0.07) 34%, rgba(234,88,12,0.03) 56%, transparent 72%)',
      }}
    />
  )
}
