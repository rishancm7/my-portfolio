import { useEffect, useState } from 'react'
import { animate, AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { name } from '../data'

const blobs = [
  { color: 'bg-accent', at: 'top-[-10%] left-[-10%]', x: [0, 220, 60, 0], y: [0, 120, 300, 0] },
  { color: 'bg-[#ff6fa5]', at: 'top-[30%] right-[-10%]', x: [0, -240, -80, 0], y: [0, 180, -120, 0] },
  { color: 'bg-[#c8f560]', at: 'bottom-[-10%] left-[25%]', x: [0, 180, -160, 0], y: [0, -220, -60, 0] },
]

export default function Effects() {
  const still = useReducedMotion()
  const [loading, setLoading] = useState(true)
  const [big, setBig] = useState(false)
  const x = useMotionValue(-500)
  const y = useMotionValue(-500)
  const sx = useSpring(x, { stiffness: 400, damping: 35 })
  const sy = useSpring(y, { stiffness: 400, damping: 35 })
  const slowX = useSpring(x, { stiffness: 60, damping: 20 })
  const slowY = useSpring(y, { stiffness: 60, damping: 20 })
  const count = useMotionValue(0)
  const percent = useTransform(count, v => `${Math.round(v)}%`)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const counting = animate(count, 100, { duration: 1.3 })
    const timer = setTimeout(() => setLoading(false), 1400)
    const move = e => {
      x.set(e.clientX)
      y.set(e.clientY)
      setBig(Boolean(e.target.closest('a, button')))
    }
    window.addEventListener('pointermove', move)
    return () => { counting.stop(); clearTimeout(timer); window.removeEventListener('pointermove', move) }
  }, [x, y, count])

  if (still) return null

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        {blobs.map((b, i) => (
          <motion.div key={i} animate={{ x: b.x, y: b.y, scale: [1, 1.3, 0.9, 1] }} transition={{ duration: 18 + i * 4, repeat: Infinity, ease: 'easeInOut' }} className={`absolute size-[28rem] rounded-full opacity-25 blur-3xl ${b.color} ${b.at}`} />
        ))}
      </div>
      <motion.div aria-hidden="true" style={{ x: slowX, y: slowY }} className="pointer-events-none fixed top-0 left-0 z-30 hidden md:block">
        <div className="-mt-40 -ml-40 size-80 rounded-full bg-accent opacity-15 blur-3xl" />
      </motion.div>
      <motion.div aria-hidden="true" style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-50 h-1.5 origin-left bg-accent" />
      <AnimatePresence>
        {loading && (
          <motion.div aria-hidden="true" exit={{ clipPath: 'circle(0% at 50% 50%)' }} initial={{ clipPath: 'circle(150% at 50% 50%)' }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }} className="fixed inset-0 z-[60] grid place-content-center bg-ink px-6 text-center text-paper">
            <motion.p className="font-display text-7xl font-extrabold md:text-9xl">{percent}</motion.p>
            <p className="mt-4 text-xl">{name}</p>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div aria-hidden="true" style={{ x: sx, y: sy }} className="pointer-events-none fixed top-0 left-0 z-[70] hidden mix-blend-difference md:block">
        <motion.div animate={{ scale: big ? 3.5 : 1 }} className="-mt-2 -ml-2 size-4 rounded-full bg-white" />
      </motion.div>
    </>
  )
}