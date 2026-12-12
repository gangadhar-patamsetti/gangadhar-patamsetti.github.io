import { motion } from 'motion/react'
import type { ComponentType, SVGProps } from 'react'
import { skills, type SkillGroup, type SkillIcon } from '../data'
import { Cloud, Database, Layout, Server, Tools } from '../icons'
import { Reveal, rise, Section, stagger } from './ui'

const icons: Record<SkillIcon, ComponentType<SVGProps<SVGSVGElement>>> = {
  server: Server,
  database: Database,
  cloud: Cloud,
  layout: Layout,
  tools: Tools,
}

// Grid placement on large screens: Backend takes the big left block.
const placement = [
  'lg:col-span-4 lg:row-span-2',
  'lg:col-span-2',
  'lg:col-span-2',
  'lg:col-span-3',
  'md:col-span-2 lg:col-span-3',
]

function CardHead({ g, big, violet }: { g: SkillGroup; big?: boolean; violet?: boolean }) {
  const Icon = icons[g.icon]
  return (
    <div className="relative flex items-start gap-4">
      <span
        className={`grid shrink-0 place-items-center rounded-xl transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110 ${
          big
            ? 'size-14 bg-gradient-to-br from-blue to-violet text-white shadow-[0_10px_30px_-10px_rgb(57_120_246/0.8)]'
            : `size-10 ${violet ? 'bg-violet/15 text-[#b89bff]' : 'bg-blue/15 text-[#7ea6ff]'}`
        }`}
      >
        <Icon width={big ? 26 : 20} height={big ? 26 : 20} />
      </span>
      <div>
        <h3 className={big ? 'text-xl font-bold sm:text-2xl' : 'text-lg font-semibold'}>{g.group}</h3>
        <p className={`mt-0.5 text-muted ${big ? 'text-[0.95rem]' : 'text-[0.9rem]'}`}>{g.summary}</p>
      </div>
    </div>
  )
}

function BackendCard({ g }: { g: SkillGroup }) {
  return (
    <div className="gradient-border group relative flex h-full flex-col overflow-hidden rounded-3xl bg-card p-5 shadow-[0_30px_80px_-45px_rgb(57_120_246/0.6)] transition-shadow duration-300 hover:shadow-[0_40px_100px_-40px_rgb(144_101_247/0.6)] sm:p-8">
      <div aria-hidden className="glow-blue absolute -top-32 -right-24 size-80 rounded-full blur-2xl" />
      <div aria-hidden className="glow-violet absolute -bottom-40 -left-24 size-80 rounded-full blur-2xl opacity-70" />
      <CardHead g={g} big />
      <motion.ul
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.15 } } }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mt-6 grid grid-cols-2 gap-2 lg:gap-2.5 sm:grid-cols-3"
      >
        {g.items.map((s, i) => (
          <motion.li
            key={s}
            variants={{ hidden: { opacity: 0, scale: 0.92 }, show: { opacity: 1, scale: 1, transition: { duration: 0.35 } } }}
            className="flex items-center gap-2.5 rounded-xl bg-bg-2/80 px-3 py-3 ring-1 ring-line transition duration-200 hover:-translate-y-0.5 hover:bg-white/[0.06] hover:ring-blue/40"
          >
            <span
              aria-hidden
              className={`size-2 shrink-0 rounded-full ${i % 3 === 0 ? 'bg-blue' : i % 3 === 1 ? 'bg-violet' : 'bg-[#5b8dff]'}`}
            />
            <span className="font-mono text-[0.82rem] leading-tight text-[#e1e6f0]">{s}</span>
          </motion.li>
        ))}
      </motion.ul>
      <div className="relative mt-auto pt-6">
        <div className="rounded-2xl bg-white/[0.03] p-4 ring-1 ring-line sm:p-5">
          <p className="font-mono text-xs text-muted">In production on PinePeople</p>
          <p className="mt-1.5 text-[0.9rem] text-[#d3d9e6]">
            Tenant-isolated auth with Spring Security and JWT, layered Spring Boot APIs, Hibernate on MySQL, Redis caching and
            idempotent Razorpay webhooks.
          </p>
        </div>
      </div>
    </div>
  )
}

function SupportCard({ g, violet }: { g: SkillGroup; violet: boolean }) {
  return (
    <div className="group relative h-full overflow-hidden rounded-2xl bg-card p-6 ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:ring-line-strong sm:p-6">
      <div
        aria-hidden
        className={`absolute -top-16 -right-16 size-40 rounded-full opacity-70 blur-2xl transition-opacity duration-500 group-hover:opacity-100 ${
          violet ? 'bg-violet/15' : 'bg-blue/15'
        }`}
      />
      <CardHead g={g} violet={violet} />
      <ul className="relative mt-4 flex flex-wrap gap-2">
        {g.items.map((s) => (
          <li
            key={s}
            className="rounded-lg bg-white/[0.04] px-3 py-1.5 font-mono text-[0.8rem] text-[#d3d9e6] ring-1 ring-line transition duration-200 hover:-translate-y-0.5 hover:text-text hover:ring-line-strong"
          >
            {s}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Ecosystem() {
  const all = Array.from(new Set(skills.flatMap((g) => g.items)))
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-3 pr-3">
      {all.map((s) => (
        <li key={s} className="rounded-full bg-white/[0.04] px-4 py-2 font-mono text-sm whitespace-nowrap text-muted ring-1 ring-line">
          {s}
        </li>
      ))}
    </ul>
  )
  return (
    <Reveal className="mt-8">
      <p className="mb-4 font-mono text-xs text-muted">Technology ecosystem</p>
      <div className="marquee group relative overflow-hidden">
        <div className="marquee-track flex w-max">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </Reveal>
  )
}

export default function Skills() {
  return (
    <Section
      id="skills"
      title="Technical expertise"
      intro="Building scalable backend systems and modern web applications using reliable technologies."
      className="bg-bg-2/60"
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.08 }}
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-6"
      >
        {skills.map((g, i) => (
          <motion.div key={g.group} variants={rise} className={`${i === 0 ? 'md:col-span-2' : ''} ${placement[i]}`}>
            {i === 0 ? <BackendCard g={g} /> : <SupportCard g={g} violet={i % 2 === 0} />}
          </motion.div>
        ))}
      </motion.div>
      <Ecosystem />
    </Section>
  )
}
