import { motion, useReducedMotion } from 'motion/react'
import { projects, type Project } from '../data'
import { ArrowUpRight, Check, Lock } from '../icons'
import { Badge, btn, rise, Section, stagger } from './ui'

function Showcase({ p, featured }: { p: Project; featured: boolean }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl p-5 ring-1 ring-line sm:p-6 ${
        featured ? 'bg-gradient-to-br from-blue/[0.14] via-bg-2 to-violet/[0.14]' : 'bg-bg-2'
      }`}
    >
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
  )
}

function ProjectCard({ p, featured }: { p: Project; featured: boolean }) {
  const reduce = useReducedMotion()
  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className={`group relative rounded-3xl bg-card p-5 transition-shadow duration-300 sm:p-8 lg:p-10 ${
        featured
          ? 'gradient-border shadow-[0_30px_80px_-40px_rgb(57_120_246/0.55)] hover:shadow-[0_40px_100px_-40px_rgb(145_103_248/0.6)]'
          : 'ring-1 ring-line hover:ring-line-strong hover:shadow-[0_30px_80px_-45px_rgb(57_120_246/0.45)]'
      }`}
    >
      <div className={`grid gap-8 lg:gap-12 ${featured ? 'lg:grid-cols-[1.15fr_0.85fr]' : 'lg:grid-cols-[0.85fr_1.15fr]'}`}>
        <div className={featured ? '' : 'lg:order-2'}>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            {featured && <span className="rounded-md bg-blue/15 px-2 py-1 text-[#8fb0ff] ring-1 ring-blue/30">Featured</span>}
            {p.link ? (
              <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-400/10 px-2 py-1 text-emerald-300 ring-1 ring-emerald-400/25">
                <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden />
                Live
              </span>
            ) : (
              p.privateNote && (
                <span className="inline-flex items-center gap-1.5 rounded-md bg-white/[0.05] px-2 py-1 text-muted ring-1 ring-line">
                  <Lock width={13} height={13} />
                  {p.privateNote}
                </span>
              )
            )}
            <span className="text-muted">{p.period}</span>
          </div>

          <h3 className={`mt-5 font-bold ${featured ? 'text-[2.6rem] leading-none sm:text-6xl' : 'text-4xl leading-none sm:text-5xl'}`}>
            {p.name}
          </h3>
          <p className="mt-3 font-display text-lg text-[#c9d1e0]">{p.kind}</p>
          <p className="mt-5 text-muted sm:text-lg">{p.description}</p>

          <h4 className="mt-8 font-display text-base font-semibold">Key contributions</h4>
          <ul className="mt-3 space-y-3">
            {p.contributions.map((c) => (
              <li key={c} className="flex gap-3 text-[0.98rem] text-[#c9d1e0]">
                <Check width={18} height={18} className="mt-1 shrink-0 text-blue" />
                <span>{c}</span>
              </li>
            ))}
          </ul>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label={`${p.name} technologies`}>
            {p.stack.map((s) => (
              <li key={s}>
                <Badge>{s}</Badge>
              </li>
            ))}
          </ul>

          {p.link && (
            <a href={p.link.href} target="_blank" rel="noopener noreferrer" className={`${btn.primary} mt-9 w-full sm:w-auto`}>
              {p.link.label}
              <ArrowUpRight width={18} height={18} />
            </a>
          )}
        </div>

        <div className={featured ? 'lg:sticky lg:top-28 lg:self-start' : 'lg:order-1 lg:sticky lg:top-28 lg:self-start'}>
          <Showcase p={p} featured={featured} />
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
            <ProjectCard p={p} featured={i === 0} />
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}
