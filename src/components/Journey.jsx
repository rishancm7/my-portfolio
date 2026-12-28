import { useRef } from 'react'
import { motion, useScroll } from 'motion/react'
import { journey } from '../data'
import Section from './Section'

export default function Journey() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 50%'] })

  return (
    <Section id="journey" title="My journey">
      <div ref={ref} className="relative pl-10">
        <div className="absolute inset-y-0 left-0 w-1 bg-ink/15" />
        <motion.div style={{ scaleY: scrollYProgress }} className="absolute inset-y-0 left-0 w-1 origin-top bg-accent" />
        <ol className="grid gap-16">
          {journey.map(j => (
            <motion.li key={j.title} initial={{ x: 80, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true, margin: '0px 0px -15% 0px' }} className="relative">
              <span aria-hidden="true" className="absolute top-2 -left-[2.9rem] size-5 rounded-full bg-accent ring-4 ring-paper" />
              <p className="font-semibold text-accent">{j.when}</p>
              <h3 className="font-display text-2xl font-bold md:text-4xl">{j.title}</h3>
              <p className="text-lg">{j.place}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  )
}