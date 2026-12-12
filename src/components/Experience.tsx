import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { useRef, type ReactNode } from 'react'
import { experience } from '../data'
import { Briefcase } from '../icons'
import { Badge, Reveal, Section } from './ui'

function TimelineItem({ icon, current, children }: { icon: ReactNode; current?: boolean; children: ReactNode }) {
  return (
    <li className="relative pb-12 pl-12 last:pb-0 sm:pl-20">
      <span
        className={`absolute top-0 left-0 grid size-9 place-items-center rounded-xl ring-1 sm:left-2 sm:size-10 ${
          current ? 'bg-gradient-to-br from-blue to-violet text-white ring-transparent' : 'bg-card text-muted ring-line-strong'
        }`}
      >
        {icon}
      </span>
      <Reveal>{children}</Reveal>
    </li>
  )
}

export default function Experience() {
  const reduce = useReducedMotion()
  const listRef = useRef<HTMLOListElement>(null)
  // The rail fills as the timeline moves through the screen
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  return (
    <Section id="experience" title="Experience">
      <ol ref={listRef} className="relative max-w-4xl">
        {/* Timeline rail, drawn progressively as you scroll */}
        <span aria-hidden className="absolute top-12 bottom-8 left-[18px] w-px bg-line sm:left-7" />
        <motion.span
          aria-hidden
          className="absolute top-12 bottom-8 left-[18px] w-px origin-top bg-gradient-to-b from-blue via-violet to-transparent sm:left-7"
          style={{ scaleY: reduce ? 1 : progress }}
        />

        <TimelineItem icon={<Briefcase width={19} height={19} />} current>
          <div className="rounded-2xl bg-card p-5 ring-1 ring-line sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-2xl font-bold sm:text-[1.7rem]">{experience.role}</h3>
              <span className="font-mono text-sm text-[#8fb0ff]">{experience.period}</span>
            </div>
            <p className="mt-1 font-display text-lg text-[#c9d1e0]">
              {experience.company}, {experience.location}
            </p>

            <ul className="mt-6 space-y-3">
              {experience.responsibilities.map((r) => (
                <li key={r} className="flex gap-3 text-[#c9d1e0]">
                  <span aria-hidden className="mt-[0.7rem] size-1.5 shrink-0 rounded-full bg-blue" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {experience.projects.map((p) => (
                <a
                  key={p.name}
                  href="#projects"
                  className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 rounded-xl bg-white/[0.03] px-4 py-3 ring-1 ring-line transition hover:ring-line-strong"
                >
                  <span className="font-display font-semibold">{p.name}</span>
                  <span className="font-mono text-xs text-muted">{p.period}</span>
                </a>
              ))}
            </div>

            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technologies used">
              {experience.tech.map((t) => (
                <li key={t}>
                  <Badge>{t}</Badge>
                </li>
              ))}
            </ul>
          </div>
        </TimelineItem>

        <TimelineItem icon={<span className="size-2 rounded-full bg-muted" />}>
          <div className="px-1 pt-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-xl font-semibold sm:text-2xl">{experience.internship.title}</h3>
              <span className="font-mono text-sm text-muted">{experience.internship.period}</span>
            </div>
            <p className="mt-1 text-muted">{experience.internship.detail}</p>
          </div>
        </TimelineItem>
      </ol>
    </Section>
  )
}
