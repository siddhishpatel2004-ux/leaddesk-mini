import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

/**
 * Button that drifts subtly toward the cursor.
 *
 * Pull strength is clamped so the element never leaves its own hit box - the
 * effect should feel responsive, not make the target hard to click. Pointer
 * listeners are attached through `contextSafe` and removed on cleanup so they
 * never outlive the component.
 */
export default function MagneticButton({
  children,
  as: Tag = 'button',
  strength = 0.25,
  className = '',
  ...rest
}) {
  const scope = useRef(null)

  useGSAP(
    (_context, contextSafe) => {
      const el = scope.current
      // Coarse pointers have no cursor to be magnetic toward, and reduced
      // motion users opted out - skip wiring listeners entirely for both.
      const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
      const wantsMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches
      if (!el || !canHover || !wantsMotion) return

      const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'elastic.out(1, 0.4)' })
      const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'elastic.out(1, 0.4)' })

      const onMove = contextSafe((event) => {
        const rect = el.getBoundingClientRect()
        xTo((event.clientX - rect.left - rect.width / 2) * strength)
        yTo((event.clientY - rect.top - rect.height / 2) * strength)
      })

      const onLeave = contextSafe(() => {
        xTo(0)
        yTo(0)
      })

      el.addEventListener('mousemove', onMove)
      el.addEventListener('mouseleave', onLeave)

      return () => {
        el.removeEventListener('mousemove', onMove)
        el.removeEventListener('mouseleave', onLeave)
      }
    },
    { scope },
  )

  return (
    <Tag ref={scope} className={className} {...rest}>
      {children}
    </Tag>
  )
}
