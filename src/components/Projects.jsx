import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { projects } from '../data'

const colors = ['bg-accent text-white', 'bg-[#c8f560] text-[#12082e]', 'bg-[#ff6fa5] text-[#12082e]']

export default function Projects() {
  const section = useRef(null)
  const track = useRef(null)
  const [distance, setDistance] = useState(0)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, v => -v * distance)

  useEffect(() => {
    const measure = () => setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth))
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  return (
    <section id="projects" ref={section} style={{ height: still ? 'auto' : `calc(100vh + ${distance}px)` }} className="ml-[calc(50%-50vw)] w-screen bg-ink text-white">
      <div className={still ? 'py-20' : 'sticky top-0 flex h-screen flex-col justify-center overflow-hidden'}>
        <h2 className="mb-8 px-6 font-display text-4xl font-extrabold md:text-7xl">Things I’ve built</h2>
        <motion.div ref={track} style={{ x: still ? 0 : x }} className={`flex gap-6 px-6 ${still ? 'flex-wrap' : 'w-max'}`}>
          {projects.map((p, i) => (
            <motion.article key={p.id} whileHover={{ y: -12, rotate: -1 }} className={`flex min-h-[55vh] w-[82vw] shrink-0 flex-col gap-4 rounded-3xl p-7 md:w-[70vw] ${colors[i % colors.length]}`}>
              {p.image && <img src={p.image} alt="" className="h-44 w-full rounded-2xl object-cover" />}
              <h3 className="mt-auto font-display text-3xl font-bold md:text-6xl">{p.title}</h3>
              <p className="max-w-xl text-lg">{p.description}</p>
              <p className="text-sm font-semibold">{p.tags.join(', ')}</p>
              <a href={p.link} target="_blank" rel="noreferrer" className="self-start rounded-full bg-white px-6 py-3 font-semibold text-[#12082e]">View code</a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}