import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

/** Elements the cursor should react to. */
const INTERACTIVE = 'a, button, [role="button"], select, [data-cursor-hover]'
/** Elements where a text caret is more useful than a pointer ring. */
const TEXT_INPUT = 'input:not([type="submit"]):not([type="button"]), textarea'

/**
 * Two-part pointer: a small solid dot that tracks tightly, and a ring that
 * trails behind and responds to what is under it.
 *
 * Only mounts for fine pointers with hover and no reduced-motion preference,
 * so touch users and anyone who opted out keep their native cursor untouched.
 * The native cursor is only hidden once this is actually active.
 */
export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useGSAP(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const wantsMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    if (!canHover || !wantsMotion) return

    // Only now do we take over the native cursor.
    document.documentElement.classList.add('has-custom-cursor')

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 })

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' })
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' })
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.42, ease: 'power3.out' })
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.42, ease: 'power3.out' })

    let revealed = false
    const onMove = (event) => {
      const { clientX: x, clientY: y } = event
      if (!revealed) {
        gsap.set([dot, ring], { x, y })
        gsap.to([dot, ring], { opacity: 1, duration: 0.3 })
        revealed = true
      }
      dotX(x)
      dotY(y)
      ringX(x)
      ringY(y)
    }

    /* --- state changes driven by what sits under the pointer --- */

    const onOver = (event) => {
      const target = event.target
      if (typeof target.closest !== 'function') return

      if (target.closest(TEXT_INPUT)) {
        // Slim vertical bar reads as "you can type here".
        gsap.to(ring, { scale: 0.42, height: 30, width: 2, borderRadius: 1, duration: 0.28, ease: 'power2.out' })
        gsap.to(dot, { opacity: 0, duration: 0.15 })
        return
      }

      if (target.closest(INTERACTIVE)) {
        gsap.to(ring, {
          scale: 1.75,
          borderColor: 'rgba(245,158,11,0.9)',
          backgroundColor: 'rgba(245,158,11,0.1)',
          duration: 0.3,
          ease: 'power2.out',
        })
        gsap.to(dot, { scale: 0.3, duration: 0.3, ease: 'power2.out' })
      }
    }

    const onOut = (event) => {
      const target = event.target
      if (typeof target.closest !== 'function') return
      if (!target.closest(`${INTERACTIVE}, ${TEXT_INPUT}`)) return

      gsap.to(ring, {
        scale: 1,
        width: 32,
        height: 32,
        borderRadius: 999,
        borderColor: 'rgba(250,246,239,0.35)',
        backgroundColor: 'rgba(0,0,0,0)',
        duration: 0.3,
        ease: 'power2.out',
      })
      gsap.to(dot, { scale: 1, opacity: 1, duration: 0.3, ease: 'power2.out' })
    }

    const onDown = () => gsap.to(ring, { scale: 0.8, duration: 0.15 })
    const onUp = () => gsap.to(ring, { scale: 1, duration: 0.25 })
    const onLeave = () => gsap.to([dot, ring], { opacity: 0, duration: 0.25 })
    const onEnter = () => gsap.to([dot, ring], { opacity: 1, duration: 0.25 })

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver)
    document.addEventListener('pointerout', onOut)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('pointerup', onUp)
    document.addEventListener('pointerleave', onLeave)
    document.addEventListener('pointerenter', onEnter)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('pointerout', onOut)
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('pointerup', onUp)
      document.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('pointerenter', onEnter)
    }
  })

  return (
    <>
      {/* Visibility is driven purely by the pointer-capability check in the
          effect above - never by a screen-width breakpoint. Hiding these at a
          breakpoint while the effect still applies `cursor: none` would leave
          a mouse user at a narrow window with no visible cursor at all. */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-8 w-8 rounded-full border border-ink/30 opacity-0 will-change-transform"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-ink opacity-0 will-change-transform"
      />
    </>
  )
}
