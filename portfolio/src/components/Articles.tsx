import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { ArrowUpRight, BookOpen } from 'lucide-react'
import { useRef } from 'react'
import { articles, type Article } from '../data/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

function ArticleCard({ article, index }: { article: Article; index: number }) {
  const body = (
    <>
      <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em] text-zinc-500 uppercase dark:text-zinc-400">
        <span className="flex items-center gap-2">
          <BookOpen size={13} className="text-blue-600 dark:text-blue-400" />
          {article.topic}
        </span>
        <span>{article.year}</span>
      </div>
      <p
        aria-hidden="true"
        className="text-outline mt-6 font-display text-7xl leading-none font-bold tracking-[-0.05em]"
      >
        {String(index + 1).padStart(2, '0')}
      </p>
      <h3 className="mt-4 text-2xl leading-snug font-bold text-balance sm:text-[1.7rem]">{article.title}</h3>
      <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-400">{article.excerpt}</p>
      <div className="mt-8 flex items-center gap-3 border-t border-zinc-200 pt-5 text-sm font-semibold dark:border-white/10">
        <span className="text-zinc-500 dark:text-zinc-400">Essay</span>
        {article.href && (
          <span className="ml-auto inline-flex items-center gap-1 text-zinc-950 dark:text-white">
            Read article
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        )}
      </div>
    </>
  )

  const className =
    'card-surface brand-hover group block p-8 duration-500 hover:-translate-y-1 sm:p-10'

  return article.href ? (
    <a href={article.href} target="_blank" rel="noreferrer" className={className}>
      {body}
    </a>
  ) : (
    <article className={className}>{body}</article>
  )
}

function Column({ items, offset, y }: { items: Article[]; offset: number; y?: MotionValue<number> }) {
  return (
    <motion.div style={y ? { y } : undefined} className="flex flex-col gap-6">
      {items.map((article, i) => (
        <Reveal key={article.title} delay={0.1 * (offset + i)}>
          <ArticleCard article={article} index={offset + i * 2} />
        </Reveal>
      ))}
    </motion.div>
  )
}

export function Articles() {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const lag = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [110, -70])

  const left = articles.filter((_, i) => i % 2 === 0)
  const right = articles.filter((_, i) => i % 2 === 1)

  return (
    <section id="articles" className="relative z-10 mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        index="04"
        eyebrow="Articles"
        title={
          <>
            Notes from the <span className="text-accent">edges of tech</span>
          </>
        }
        description="Writing on the science and frontier ideas I keep coming back to."
      />
      <div ref={ref} className="mt-14 grid items-start gap-6 md:grid-cols-2 md:pb-16">
        <Column items={left} offset={0} />
        <Column items={right} offset={1} y={lag} />
      </div>
    </section>
  )
}
