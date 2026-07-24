import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

/**
 * Hairline gold progress bar pinned to the top of the viewport, scrubbed
 * directly by scroll position so it always reflects the true location on the
 * page rather than an animation that can drift out of sync.
 */
export default function ScrollProgress() {
  const ref = useRef(null)

  useGSAP(() => {
    const el = ref.current
    if (!el) return

    // Scrub-driven, so it is meaningful even for reduced-motion users - it
    // reports position rather than decorating. Keep it in that case too.
    gsap.fromTo(
      el,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        transformOrigin: 'left center',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3,
        },
      },
    )
  })

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 bg-transparent"
    >
      <div ref={ref} className="h-full w-full origin-left scale-x-0 bg-gold" />
    </div>
  )
}
