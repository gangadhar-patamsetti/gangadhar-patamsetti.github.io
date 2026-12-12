import { motion } from 'motion/react'
import { highlights } from '../data'
import { container, rise, stagger } from './ui'

/** A compact band of checkable facts directly under the hero. */
export default function Highlights() {
  return (
    <section aria-label="Highlights" className="relative pb-16 sm:pb-24">
      <div className={container}>
        <motion.dl
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid overflow-hidden rounded-2xl bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-4"
          style={{ gap: '1px' }}
        >
          {highlights.map((h, i) => (
            <motion.div key={h.label} variants={rise} className="relative bg-card/95 p-6 sm:p-7">
              <span
                aria-hidden
                className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${
                  i % 2 ? 'from-violet/0 via-violet/70 to-violet/0' : 'from-blue/0 via-blue/70 to-blue/0'
                }`}
              />
              <dt className="font-mono text-xs text-muted">{h.label}</dt>
              <dd>
                <p className="mt-2 font-display text-xl font-semibold leading-tight">{h.value}</p>
                <p className="mt-2 text-[0.95rem] leading-snug text-muted">{h.detail}</p>
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
