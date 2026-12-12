import { motion } from 'motion/react'
import type { ComponentType, SVGProps } from 'react'
import { highlights, type HighlightIcon } from '../data'
import { Api, Building, Cloud, Database, Lock } from '../icons'
import { container, rise, stagger } from './ui'

const icons: Record<HighlightIcon, ComponentType<SVGProps<SVGSVGElement>>> = {
  building: Building,
  api: Api,
  lock: Lock,
  database: Database,
  cloud: Cloud,
}

/** Backend-focused strengths, right under the hero. */
export default function Highlights() {
  return (
    <section aria-label="Professional highlights" className="relative pb-2">
      <div className={container}>
        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="grid overflow-hidden rounded-2xl bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-5"
          style={{ gap: '1px' }}
        >
          {highlights.map((h, i) => {
            const Icon = icons[h.icon]
            const violet = i % 2 === 1
            return (
              <motion.li
                key={h.title}
                variants={rise}
                className={`group relative flex gap-4 bg-card/95 p-5 lg:block ${i === highlights.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              >
                <span
                  aria-hidden
                  className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${
                    violet ? 'from-violet/0 via-violet/70 to-violet/0' : 'from-blue/0 via-blue/70 to-blue/0'
                  }`}
                />
                <span
                  className={`grid size-10 shrink-0 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${
                    violet ? 'bg-violet/15 text-[#b89bff]' : 'bg-blue/15 text-[#7ea6ff]'
                  }`}
                >
                  <Icon width={20} height={20} />
                </span>
                <div>
                  <h3 className="text-base font-semibold leading-snug lg:mt-3">{h.title}</h3>
                  <p className="mt-1 text-[0.88rem] leading-snug text-muted">{h.detail}</p>
                </div>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}
