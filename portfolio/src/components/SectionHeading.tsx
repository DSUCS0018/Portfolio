import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type SectionHeadingProps = {
  index: string
  eyebrow: string
  title: ReactNode
  description?: string
  className?: string
}

export function SectionHeading({ index, eyebrow, title, description, className = '' }: SectionHeadingProps) {
  return (
    <Reveal className={`max-w-2xl ${className}`}>
      <p className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-zinc-500 uppercase dark:text-zinc-400">
        <span className="text-accent font-semibold">{index}</span>
        <span className="h-px w-8 bg-gradient-to-r from-blue-500/70 to-rose-500/70" />
        <span className="text-blue-700/80 dark:text-blue-300/80">{eyebrow}</span>
      </p>
      <h2 className="text-4xl leading-[1.05] font-bold text-balance sm:text-5xl">{title}</h2>
      {description && (
        <p className="mt-5 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">{description}</p>
      )}
    </Reveal>
  )
}
