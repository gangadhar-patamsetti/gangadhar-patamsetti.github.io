import { motion, useReducedMotion } from 'motion/react'
import { projects, type Project } from '../data'
import { ArrowUpRight, Check, Lock } from '../icons'
import { btn, rise, Section, stagger } from './ui'

/**
 * Each project gets its own accent so they don't look like copies of each other:
 * PinePeople leads with electric blue, Ziska with violet.
 */
const themes = {
  blue: {
    border: 'gradient-border',
    glow: 'shadow-[0_30px_80px_-40px_rgb(57_120_246/0.55)] hover:shadow-[0_40px_110px_-35px_rgb(57_120_246/0.75)]',
    panel: 'bg-gradient-to-br from-blue/[0.16] via-bg-2 to-violet/[0.10]',
    check: 'text-blue',
    tag: 'bg-blue/15 text-[#8fb0ff] ring-blue/30',
    badge: 'bg-blue/[0.08] text-[#c7d6ff] ring-blue/25',
  },
  violet: {
    border: 'gradient-border gradient-border--violet',
    glow: 'shadow-[0_30px_80px_-45px_rgb(144_101_247/0.5)] hover:shadow-[0_40px_110px_-35px_rgb(144_101_247/0.7)]',
    panel: 'bg-gradient-to-br from-violet/[0.18] via-bg-2 to-fuchsia-500/[0.08]',
    check: 'text-violet',
    tag: 'bg-violet/15 text-[#c4b0ff] ring-violet/30',
    badge: 'bg-violet/[0.08] text-[#dcd0ff] ring-violet/25',
  },
}

function Showcase({ p, theme }: { p: Project; theme: (typeof themes)['blue'] }) {
  return (
    // Gentle zoom when the card is hovered, in place of a screenshot
    <div className={`relative overflow-hidden rounded-2xl ring-1 ring-line ${theme.panel}`}>
      <div className="p-5 transition-transform duration-500 ease-out group-hover:scale-[1.025] sm:p-6">
        <div aria-hidden className="hero-grid absolute inset-0 opacity-60" />
        <p className="relative font-mono text-xs text-muted">{p.showcaseTitle}</p>
        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="relative mt-4 grid grid-cols-2 gap-2.5 sm:gap-3"
        >
          {p.showcase.map((m) => (
            <motion.li key={m.title} variants={rise} className="rounded-xl bg-card/90 p-3.5 ring-1 ring-line backdrop-blur sm:p-4">
              <p className="font-display font-semibold">{m.title}</p>
              <p className="mt-0.5 text-[0.85rem] leading-snug text-muted">{m.detail}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </div>
  )
}

function ProjectCard({ p, featured, accent }: { p: Project; featured: boolean; accent: keyof typeof themes }) {
  const reduce = useReducedMotion()
  const t = themes[accent]
  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className={`group relative rounded-3xl bg-card p-5 transition-shadow duration-300 sm:p-8 lg:p-10 ${t.border} ${t.glow}`}
    >
      {/* Alternating layout: showcase on the right for PinePeople, on the left for Ziska */}
      <div className={`grid gap-8 lg:items-center lg:gap-12 ${featured ? 'lg:grid-cols-[1.1fr_0.9fr]' : 'lg:grid-cols-[0.9fr_1.1fr]'}`}>
        <div className={featured ? '' : 'lg:order-2'}>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            {featured && <span className={`rounded-md px-2 py-1 ring-1 ${t.tag}`}>Featured</span>}
            {p.link ? (
              <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-400/10 px-2 py-1 text-emerald-300 ring-1 ring-emerald-400/25">
                <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden />
                Live
              </span>
            ) : (
              p.privateNote && (
                <span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 ring-1 ${t.tag}`}>
                  <Lock width={13} height={13} />
                  {p.privateNote}
                </span>
              )
            )}
            <span className="text-muted">{p.period}</span>
          </div>

          <h3 className={`mt-5 font-bold leading-none ${featured ? 'text-[2.6rem] sm:text-6xl' : 'text-4xl sm:text-5xl'}`}>{p.name}</h3>
          <p className="mt-3 font-display text-lg text-[#c9d1e0]">{p.kind}</p>
          <p className="mt-4 max-w-xl text-muted sm:text-lg">{p.description}</p>

          <ul className="mt-7 space-y-2.5" aria-label="Key contributions">
            {p.contributions.map((c) => (
              <li key={c} className="flex gap-3 text-[0.98rem] text-[#d3d9e6]">
                <Check width={18} height={18} className={`mt-1 shrink-0 ${t.check}`} />
                <span>{c}</span>
              </li>
            ))}
          </ul>

          <ul className="mt-7 flex flex-wrap gap-2" aria-label={`${p.name} technologies`}>
            {p.stack.map((s) => (
              <li key={s} className={`rounded-md px-2.5 py-1 font-mono text-[0.8rem] leading-none ring-1 ${t.badge}`}>
                {s}
              </li>
            ))}
          </ul>

          {p.link && (
            <a href={p.link.href} target="_blank" rel="noopener noreferrer" className={`${btn.primary} mt-8 w-full sm:w-auto`}>
              {p.link.label}
              <ArrowUpRight width={18} height={18} />
            </a>
          )}
        </div>

        <div className={featured ? '' : 'lg:order-1'}>
          <Showcase p={p} theme={t} />
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Featured projects"
      intro="Products I build at PineBlue Software Solutions. The code belongs to the company and its clients, so I describe my part in them here."
    >
      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05 }} className="space-y-8">
        {projects.map((p, i) => (
          <motion.div key={p.name} variants={rise}>
            <ProjectCard p={p} featured={i === 0} accent={i === 0 ? 'blue' : 'violet'} />
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}
