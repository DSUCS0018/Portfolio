import { motion } from 'framer-motion'
import {
  ChartColumn,
  Bot,
  Bug,
  ClipboardCheck,
  Code,
  Database,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import type { MouseEvent } from 'react'
import { skills, type SkillGroup } from '../data/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const icons: Record<SkillGroup['icon'], LucideIcon> = {
  automation: Bot,
  testing: Bug,
  process: ClipboardCheck,
  languages: Code,
  tools: Wrench,
  web: Database,
  analytics: ChartColumn,
}

const spans = [
  'md:col-span-3',
  'md:col-span-3',
  'md:col-span-2',
  'md:col-span-2',
  'md:col-span-2',
  'md:col-span-3',
  'md:col-span-3',
]

function trackPointer(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

export function Skills() {
  return (
    <section id="skills" className="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-28">
      <SectionHeading
        index="01"
        eyebrow="Toolkit"
        title={
          <>
            Tools I use to <span className="text-accent">ship with confidence</span>
          </>
        }
        description="From the first test case to the CI gate that blocks a bad build, plus the web stack and analytics to measure what matters."
      />

      <div className="mt-14 grid gap-4 md:grid-cols-6">
        {skills.map((group, i) => {
          const Icon = icons[group.icon]
          return (
            <Reveal key={group.title} delay={i * 0.05} className={spans[i]}>
              <div
                onMouseMove={trackPointer}
                className="card-surface spotlight brand-hover group h-full p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 transition-[transform,color,background-color] duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-rose-500/10 group-hover:text-rose-600 dark:bg-blue-500/15 dark:text-blue-400 dark:group-hover:text-rose-400">
                    <Icon size={19} strokeWidth={1.8} />
                  </span>
                  <h3 className="text-lg font-semibold">{group.title}</h3>
                  <span className="ml-auto font-mono text-[11px] text-zinc-400">
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <motion.li
                      key={item}
                      whileHover={{ y: -3 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                      className="cursor-default rounded-full border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs text-zinc-700 hover:border-blue-400/60 hover:text-zinc-950 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-blue-400/50 dark:hover:text-white"
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
