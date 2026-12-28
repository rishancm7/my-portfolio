import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

export default function Section({ id, title, children }) {
  const ref = useRef(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 90%', 'start 40%'] })
  const fill = useTransform(scrollYProgress, [0, 1], ['100% 0', '0% 0'])

  return (
    <section id={id} className="py-24">
      <motion.h2
        ref={ref}
        style={{ backgroundPosition: still ? '0% 0' : fill }}
        className="mb-14 bg-[linear-gradient(90deg,var(--color-accent)_50%,color-mix(in_srgb,var(--color-ink)_15%,transparent)_50%)] bg-[length:200%_100%] bg-clip-text pb-2 text-center font-display text-5xl font-extrabold text-transparent md:text-7xl"
      >
        {title}
      </motion.h2>
      {children}
    </section>
  )
}