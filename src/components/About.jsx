import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { about } from '../data'
import Section from './Section'

function Word({ progress, range, still, children }) {
  const opacity = useTransform(progress, range, [0.12, 1])
  const y = useTransform(progress, range, [30, 0])
  const rotate = useTransform(progress, range, [8, 0])
  return <motion.span className="inline-block" style={still ? undefined : { opacity, y, rotate }}>{children}</motion.span>
}

export default function About() {
  const ref = useRef(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 90%', 'end 55%'] })
  const words = about.split(' ')

  return (
    <Section id="about" title="About me">
      <p ref={ref} className="flex flex-wrap justify-center gap-x-3 text-center font-display text-3xl leading-snug font-bold md:text-5xl">
        {words.map((w, i) => (
          <Word key={i} still={still} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
        ))}
      </p>
    </Section>
  )
}