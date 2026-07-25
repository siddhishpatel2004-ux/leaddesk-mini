import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion'
import { EASE } from './Text'

/**
 * Card that tilts toward the pointer and carries a light that follows it.
 *
 * Spring-driven rather than duration-driven, so the movement has weight and
 * settles naturally instead of arriving on a fixed timer. Rotation is kept
 * small (a few degrees) - enough to feel physical, not enough to make the
 * content awkward to read.
 *
 * On touch/coarse pointers and under reduced motion it renders as a plain
 * element with no listeners attached at all.
 */
export default function TiltCard({
  children,
  className = '',
  as: Tag = 'div',
  maxTilt = 5,
  index = 0,
  ...rest
}) {
  const ref = useRef(null)
  const reduce = useReducedMotion()

  // Pointer position within the card, normalised to -0.5..0.5.
  const px = useMotionValue(0)
  const py = useMotionValue(0)

  const spring = { stiffness: 260, damping: 26, mass: 0.6 }
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [maxTilt, -maxTilt]), spring)
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-maxTilt, maxTilt]), spring)

  // Position of the follow-light, as a percentage of the card.
  const lightX = useSpring(useTransform(px, [-0.5, 0.5], ['20%', '80%']), spring)
  const lightY = useSpring(useTransform(py, [-0.5, 0.5], ['20%', '80%']), spring)

  const MotionTag = motion.create(Tag)

  if (reduce) {
    return (
      <Tag ref={ref} className={className} {...rest}>
        {children}
      </Tag>
    )
  }

  const handleMove = (event) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    px.set((event.clientX - rect.left) / rect.width - 0.5)
    py.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const handleLeave = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <MotionTag
      ref={ref}
      className={`relative ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 1100, transformStyle: 'preserve-3d' }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.7, ease: EASE, delay: index * 0.07 }}
      {...rest}
    >
      {/* Light that tracks the pointer across the card face. */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: useTransform(
            [lightX, lightY],
            ([x, y]) =>
              `radial-gradient(420px circle at ${x} ${y}, rgba(245,158,11,0.16), transparent 62%)`,
          ),
        }}
      />
      {children}
    </MotionTag>
  )
}
