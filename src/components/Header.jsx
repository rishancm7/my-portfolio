import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { name, intro, skills } from '../data'

function Magnetic({ children, ...props }) {
  const still = useReducedMotion()
  const x = useSpring(0)
  const y = useSpring(0)
  function move(e) {
    if (still || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.35)
    y.set((e.clientY - r.top - r.height / 2) * 0.35)
  }
  return <motion.a {...props} style={{ x, y }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0) }}>{children}</motion.a>
}

export default function Header() {
  const still = useReducedMotion()
  const { scrollY } = useScroll()
  const left = useTransform(scrollY, [0, 700], [0, -160])
  const right = useTransform(scrollY, [0, 700], [0, 160])
  const [first, ...rest] = name.split(' ')
  const all = skills.flatMap(s => s.items)
  const lines = [first, rest.join(' ')]

  return (
    <header className="ml-[calc(50%-50vw)] w-screen overflow-hidden pt-16">
      <h1 aria-label={name} className="px-6 font-display text-[13vw] leading-none font-extrabold lg:text-[9rem]">
        {lines.map((line, i) => (
          <motion.span key={i} aria-hidden="true" style={{ x: still ? 0 : i ? right : left }} className={`flex overflow-hidden pb-3 whitespace-pre ${i ? 'justify-end text-accent' : ''}`}>
            {[...line].map((c, j) => (
              <motion.span key={j} className="inline-block" initial={{ y: '110%', rotate: 25 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 1, delay: 1.4 + i * 0.2 + j * 0.04, ease: [0.22, 1, 0.36, 1] }}>{c}</motion.span>
            ))}
          </motion.span>
        ))}
      </h1>
      <div className="mx-auto mt-10 flex max-w-5xl flex-col items-center gap-8 px-6 md:flex-row">
        <motion.img src="/me.jpg" alt={`Portrait of ${name}`} whileHover={{ scale: 1.08, rotate: 4 }} className="size-52 rounded-full object-cover" />
        <div className="flex-1">
          <p className="text-2xl font-semibold">Full stack developer</p>
          <p className="mt-2 max-w-md text-lg">{intro}</p>
        </div>
        <Magnetic href="#projects" className="grid size-36 place-items-center rounded-full bg-accent text-center font-semibold text-white">View my projects</Magnetic>
      </div>
      <div aria-hidden="true" className="my-20 -rotate-2 overflow-hidden bg-ink py-5 text-white">
        <motion.div className="flex w-max font-display text-3xl" animate={still ? undefined : { x: ['0%', '-50%'] }} transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}>
          {[...all, ...all, ...all, ...all].map((s, i) => <span key={i} className="px-6 whitespace-nowrap">{s} ✦</span>)}
        </motion.div>
      </div>
    </header>
  )
}