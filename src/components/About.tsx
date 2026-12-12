import { motion } from 'motion/react'
import { about } from '../data'
import { Reveal, rise, Section, stagger } from './ui'

export default function About() {
  return (
    <Section id="about" title="About me" className="bg-bg-2/60">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <p className="font-display text-[1.45rem] leading-snug font-medium text-text sm:text-[1.7rem]">{about.lead}</p>
          <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {about.facts.map((f) => (
              <div key={f.label} className="bg-card px-5 py-4">
                <dt className="font-mono text-xs text-muted">{f.label}</dt>
                <dd className="mt-1 font-display font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-x-10 gap-y-9 sm:grid-cols-2"
        >
          {about.points.map((p, i) => (
            <motion.li key={p.title} variants={rise} className="relative pl-5">
              <span
                aria-hidden
                className={`absolute top-1.5 bottom-1 left-0 w-0.5 rounded-full ${i % 2 ? 'bg-violet' : 'bg-blue'}`}
              />
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-1.5 text-muted">{p.detail}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </Section>
  )
}
