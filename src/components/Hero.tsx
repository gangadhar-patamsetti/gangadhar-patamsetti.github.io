import { motion } from 'motion/react'
import { profile } from '../data'
import { Download, GitHub, LinkedIn, MapPin, Mail } from '../icons'
import HeroVisual from './HeroVisual'
import { btn, container, IconLink, rise, stagger } from './ui'

const coreStack = ['Java 17+', 'Spring Boot', 'REST APIs', 'MySQL', 'AWS', 'React']

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-10 sm:pt-32 sm:pb-12 lg:pt-36">
      {/* Background: faint grid and two soft glows */}
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
      <div aria-hidden className="glow-blue drift-a pointer-events-none absolute -top-40 -left-40 size-[38rem] rounded-full blur-2xl" />
      <div aria-hidden className="glow-violet drift-b pointer-events-none absolute top-10 -right-48 size-[34rem] rounded-full blur-2xl" />

      <div className={`${container} relative grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12`}>
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.p variants={rise} className="inline-flex items-center gap-2 font-mono text-sm text-muted">
            <MapPin width={16} height={16} className="text-blue" />
            {profile.location}
          </motion.p>

          {/* Each line of the name slides up from behind a mask */}
          <h1
            aria-label={profile.name}
            className="mt-4 text-[clamp(2.4rem,6vw,4.1rem)] leading-[1.02] font-bold tracking-[-0.035em]"
          >
            {profile.name.split(' ').map((word, i) => (
              <span key={word} aria-hidden className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p variants={rise} className="mt-3 font-display text-base font-medium text-[#c9d1e0] sm:text-lg">
            {profile.positioning}
          </motion.p>

          <motion.p
            variants={rise}
            className="mt-5 max-w-2xl font-display text-[clamp(1.35rem,2.5vw,1.85rem)] leading-[1.15] font-semibold tracking-[-0.02em]"
          >
            {profile.headlineStart}
            <span className="text-gradient">{profile.headlineAccent}</span>
            {profile.headlineEnd}
          </motion.p>

          <motion.p variants={rise} className="mt-4 max-w-xl text-muted sm:text-[1.05rem] sm:leading-relaxed">
            {profile.intro}
          </motion.p>

          <motion.div variants={rise} className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a href={profile.resume} download={profile.resumeFileName} className={btn.primary}>
              <Download />
              Download Resume
            </a>
            <a href="#contact" className={btn.secondary}>
              <Mail />
              Let's Connect
            </a>
            <div className="flex gap-3 sm:ml-1">
              <IconLink href={profile.linkedin} label="LinkedIn">
                <LinkedIn width={19} height={19} />
              </IconLink>
              <IconLink href={profile.github} label="GitHub">
                <GitHub width={20} height={20} />
              </IconLink>
            </div>
          </motion.div>

          <motion.ul variants={rise} className="mt-7 flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm text-muted" aria-label="Core stack">
            {coreStack.map((s) => (
              <li key={s} className="flex items-center gap-2">
                <span className="size-1 rounded-full bg-blue" aria-hidden />
                {s}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <HeroVisual />
      </div>
    </section>
  )
}
