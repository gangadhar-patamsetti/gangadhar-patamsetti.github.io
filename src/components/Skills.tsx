import { motion } from 'motion/react'
import type { ComponentType, SVGProps } from 'react'
import { skills, type SkillGroup } from '../data'
import { Cloud, Database, Layout, Server, Shield } from '../icons'
import { rise, Section, stagger } from './ui'

const icons: Record<SkillGroup['icon'], ComponentType<SVGProps<SVGSVGElement>>> = {
  server: Server,
  layout: Layout,
  database: Database,
  shield: Shield,
  cloud: Cloud,
}

export default function Skills() {
  return (
    <Section id="skills" title="Skills" intro="The tools I use to build, secure and ship products.">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-6"
      >
        {skills.map((g, i) => {
          const Icon = icons[g.icon]
          const violet = i % 2 === 1
          // Backend and frontend get the wider slots on large screens
          const span = i < 2 ? 'lg:col-span-3' : i === skills.length - 1 ? 'md:col-span-2 lg:col-span-2' : 'lg:col-span-2'
          return (
            <motion.article
              key={g.group}
              variants={rise}
              className={`${span} relative overflow-hidden rounded-2xl bg-card p-6 ring-1 ring-line sm:p-7`}
            >
              <div
                aria-hidden
                className={`absolute -top-16 -right-16 size-40 rounded-full blur-2xl ${violet ? 'bg-violet/15' : 'bg-blue/15'}`}
              />
              <div className="relative flex items-center gap-3">
                <span
                  className={`grid size-10 place-items-center rounded-xl ${
                    violet ? 'bg-violet/15 text-[#b89bff]' : 'bg-blue/15 text-[#7ea6ff]'
                  }`}
                >
                  <Icon width={20} height={20} />
                </span>
                <h3 className="text-xl font-semibold">{g.group}</h3>
              </div>
              <ul className="relative mt-5 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-lg bg-white/[0.04] px-3 py-1.5 font-mono text-[0.84rem] text-[#d3d9e6] ring-1 ring-line"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </motion.article>
          )
        })}
      </motion.div>
    </Section>
  )
}
