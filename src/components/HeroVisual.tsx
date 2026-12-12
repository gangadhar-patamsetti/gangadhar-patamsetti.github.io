import { motion } from 'motion/react'
import { delivered, profile } from '../data'
import { Check } from '../icons'

/** Hero card: who I am and what I have delivered, taken from the resume. */
export default function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
      className="relative mx-auto w-full max-w-md lg:max-w-none"
    >
      <div aria-hidden className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-blue/25 via-transparent to-violet/25 blur-2xl" />

      <div className="gradient-border relative rounded-3xl bg-card/90 p-5 shadow-2xl shadow-black/40 backdrop-blur sm:p-7">
        {/* Profile header */}
        <div className="flex items-center gap-4">
          <div className="relative shrink-0 rounded-full bg-gradient-to-br from-blue to-violet p-[2px]">
            {profile.photo ? (
              <img
                src={profile.photo}
                alt={`Photo of ${profile.name}`}
                width={72}
                height={72}
                className="size-16 rounded-full bg-bg-2 object-cover sm:size-[4.5rem]"
              />
            ) : (
              <span className="grid size-16 place-items-center rounded-full bg-bg-2 font-display text-xl font-bold sm:size-[4.5rem]">
                GP
              </span>
            )}
          </div>
          <div className="min-w-0">
            <p className="font-display text-lg font-semibold leading-tight sm:text-xl">{profile.name}</p>
            <p className="mt-0.5 text-[0.95rem] text-muted">{profile.role} at PineBlue</p>
          </div>
        </div>

        <p className="mt-6 font-mono text-xs text-muted">What I've delivered</p>
        <motion.ul
          className="mt-3 space-y-2.5"
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.6 } } }}
        >
          {delivered.map((d) => (
            <motion.li
              key={d.title}
              variants={{ hidden: { opacity: 0, x: 12 }, show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } } }}
              className="flex items-start gap-3 rounded-xl bg-white/[0.03] px-4 py-3 ring-1 ring-line"
            >
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-blue/15 text-[#8fb0ff]">
                <Check width={14} height={14} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <p className="font-display font-semibold leading-snug">{d.title}</p>
                  <span className={`font-mono text-[0.72rem] ${d.project === 'Ziska' ? 'text-[#c4b0ff]' : 'text-[#8fb0ff]'}`}>
                    {d.project}
                  </span>
                </div>
                <p className="text-[0.88rem] leading-snug text-muted">{d.detail}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </motion.div>
  )
}
