import { motion } from 'motion/react'
import { about, education } from '../data'
import { Cap } from '../icons'
import { Reveal, rise, Section, stagger } from './ui'

export default function About() {
  return (
    <Section id="about" title="About me" className="bg-bg-2/60">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        <Reveal>
          <p className="font-display text-[1.15rem] leading-snug font-medium sm:text-[1.3rem]">{about.journey}</p>

          <div className="mt-6 flex gap-4 rounded-2xl bg-card p-5 ring-1 ring-line sm:p-6">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-violet/15 text-[#b89bff]">
              <Cap width={20} height={20} />
            </span>
            <div>
              <p className="font-display font-semibold leading-snug">{education.degree}</p>
              <p className="mt-0.5 text-muted">{education.school}</p>
              <p className="mt-1 font-mono text-sm text-muted">{education.period}</p>
            </div>
          </div>
        </Reveal>

        <div>
          <h3 className="font-mono text-sm font-normal tracking-normal text-muted">Focus areas</h3>
          <motion.ul
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-2"
          >
            {about.focus.map((p, i) => (
              <motion.li key={p.title} variants={rise} className="relative pl-5">
                <span
                  aria-hidden
                  className={`absolute top-1.5 bottom-1 left-0 w-0.5 rounded-full ${i % 2 ? 'bg-violet' : 'bg-blue'}`}
                />
                <h4 className="text-base font-semibold leading-snug">{p.title}</h4>
                <p className="mt-1 text-[0.95rem] text-muted">{p.detail}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </Section>
  )
}
