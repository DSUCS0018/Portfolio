import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { Project } from '../data/content'
import { setScrollLocked } from '../lib/scroll'

type ProjectModalProps = {
  project: Project | null
  onClose: () => void
}

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
}

const item = {
  hidden: { opacity: 0, y: 14, filter: 'blur(4px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
}

function Explanation({ project }: { project: Project }) {
  const [thinking, setThinking] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setThinking(false), 900)
    return () => window.clearTimeout(timer)
  }, [])

  if (thinking) {
    return (
      <div className="flex items-center gap-3 py-10 font-mono text-sm text-zinc-500 dark:text-zinc-400">
        <span className="flex gap-1">
          {[0, 1, 2].map((dot) => (
            <motion.span
              key={dot}
              className="size-1.5 rounded-full bg-rose-500"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: dot * 0.12 }}
            />
          ))}
        </span>
        Reading the architecture of {project.title}…
      </div>
    )
  }

  return (
    <motion.div variants={list} initial="hidden" animate="show" className="space-y-7">
      <motion.p variants={item} className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-200">
        {project.explainer.overview}
      </motion.p>

      <motion.div variants={item}>
        <h4 className="mb-3 font-mono text-xs tracking-[0.2em] text-blue-600 uppercase dark:text-blue-400">
          Architecture
        </h4>
        <ol className="space-y-3">
          {project.explainer.architecture.map((step, i) => (
            <motion.li variants={item} key={step} className="flex gap-3 text-[15px] leading-relaxed">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-zinc-100 font-mono text-[11px] font-semibold text-zinc-950 dark:bg-white/10 dark:text-white">
                {i + 1}
              </span>
              <span className="text-zinc-600 dark:text-zinc-300">{step}</span>
            </motion.li>
          ))}
        </ol>
      </motion.div>

      <motion.div variants={item}>
        <h4 className="mb-3 font-mono text-xs tracking-[0.2em] text-blue-600 uppercase dark:text-blue-400">
          Impact
        </h4>
        <ul className="grid gap-2.5">
          {project.explainer.impact.map((point) => (
            <motion.li
              variants={item}
              key={point}
              className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-[15px] text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
            >
              {point}
            </motion.li>
          ))}
        </ul>
      </motion.div>

      <motion.div variants={item} className="flex flex-wrap gap-1.5">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="rounded-md bg-zinc-100 px-2 py-1 font-mono text-[11px] text-zinc-600 dark:bg-white/5 dark:text-zinc-400"
          >
            {tech}
          </span>
        ))}
      </motion.div>
    </motion.div>
  )
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return
    setScrollLocked(true)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      setScrollLocked(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center p-3 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-zinc-950/40 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="explainer-title"
            initial={{ y: 40, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 30, scale: 0.97, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-2xl dark:border-white/10 dark:bg-zinc-900"
          >
            <div
              className="relative shrink-0 overflow-hidden px-7 pt-7 pb-6 text-white"
              style={{
                backgroundImage: `radial-gradient(circle at 0% 0%, rgb(37 99 235 / 0.55), transparent 50%), radial-gradient(circle at 100% 100%, rgb(225 29 72 / 0.55), transparent 55%), linear-gradient(125deg, ${project.hue[0]}, ${project.hue[1]})`,
              }}
            >
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-white/80 uppercase">
                <Sparkles size={13} /> AI Explainer
              </p>
              <h3 id="explainer-title" className="mt-3 pr-10 text-3xl font-bold">
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-white/80">
                {project.subtitle} · {project.year} · {project.status}
              </p>
              <motion.button
                type="button"
                onClick={onClose}
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Close explainer"
                autoFocus
                className="absolute top-5 right-5 flex size-9 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white backdrop-blur hover:bg-white/30"
              >
                <X size={18} />
              </motion.button>
            </div>
            <div data-lenis-prevent className="overflow-y-auto px-7 py-7">
              <Explanation key={project.id} project={project} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
