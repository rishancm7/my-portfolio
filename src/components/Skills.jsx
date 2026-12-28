import { motion } from 'motion/react'
import { skills } from '../data'
import Section from './Section'

export default function Skills() {
  return (
    <Section id="skills" title="My stack">
      <dl className="grid gap-10">
        {skills.map((g, row) => (
          <motion.div key={g.group} initial={{ x: row % 2 ? 120 : -120, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ type: 'spring', bounce: 0.35, duration: 1 }} className="grid gap-4 border-b border-ink/15 pb-8 md:grid-cols-[14rem_1fr]">
            <dt className="font-display text-2xl font-bold">{g.group}</dt>
            <dd className="flex flex-wrap gap-3">
              {g.items.map(i => (
                <motion.span key={i} whileHover={{ scale: 1.15, rotate: -5 }} className="rounded-full border border-ink/25 bg-white px-6 py-3 text-xl hover:bg-accent hover:text-white">{i}</motion.span>
              ))}
            </dd>
          </motion.div>
        ))}
      </dl>
    </Section>
  )
}