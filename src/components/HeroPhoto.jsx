import { motion } from 'motion/react'
import { name } from '../data'

const N = 5

export default function HeroPhoto() {
  return (
    <motion.div
      role="img" aria-label={`Portrait of ${name}`}
      initial="scattered" animate="joined" whileHover="split"
      className="relative size-72 shrink-0 md:size-80"
    >
      {Array.from({ length: N * N }, (_, i) => {
        const col = i % N
        const row = Math.floor(i / N)
        const dx = col - 2
        const dy = row - 2
        return (
          <motion.div
            key={i}
            variants={{
              scattered: { x: dx * 120, y: dy * 120, rotate: (dx - dy) * 45, opacity: 0, scale: 0.3 },
              joined: { x: 0, y: 0, rotate: 0, opacity: 1, scale: 1.01, transition: { type: 'spring', bounce: 0.3, duration: 1.2, delay: 1.5 + (col + row) * 0.08 } },
              split: { x: dx * 7, y: dy * 7, scale: 0.94, transition: { type: 'spring', bounce: 0.5 } },
            }}
            className="absolute overflow-hidden"
            style={{ width: `${100 / N}%`, height: `${100 / N}%`, left: `${col * (100 / N)}%`, top: `${row * (100 / N)}%` }}
          >
            <img
              src="/me.jpg" alt=""
              className="absolute max-w-none object-cover"
              style={{ width: `${N * 100}%`, height: `${N * 100}%`, left: `${-col * 100}%`, top: `${-row * 100}%` }}
            />
          </motion.div>
        )
      })}
    </motion.div>
  )
}