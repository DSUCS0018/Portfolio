import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { ArrowRight, Download, Mail, MapPin, Phone } from 'lucide-react'
import { useRef } from 'react'
import { profile } from '../data/content'
import { scrollToTarget } from '../lib/scroll'

const ease = [0.22, 1, 0.36, 1] as const

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: 0.1 + i * 0.09 } }),
}

const testLines = [
  { name: 'test_search_returns_results' },
  { name: 'test_cart_add_remove' },
  { name: 'test_checkout_happy_path' },
  { name: 'test_no_broken_links_or_images' },
  { name: 'test_wcag_axe_scan' },
]

function Portrait({ progress, intensity }: { progress: MotionValue<number>; intensity: number }) {
  const imageY = useTransform(progress, [0, 1], [0, 70 * intensity])

  return (
    <div className="relative mx-auto w-full max-w-sm [@media(max-height:820px)]:max-w-[19rem]">
      <div
        aria-hidden="true"
        className="absolute top-[10%] -left-10 h-3/4 w-2/3 rounded-full bg-[#2563EB] opacity-25 blur-3xl dark:opacity-40"
      />
      <div
        aria-hidden="true"
        className="absolute top-[5%] -right-10 h-3/4 w-2/3 rounded-full bg-[#E11D48] opacity-25 blur-3xl dark:opacity-40"
      />

      <div className="relative rounded-3xl bg-gradient-to-br from-blue-500/40 via-zinc-700/40 to-rose-500/40 p-px shadow-[-24px_24px_70px_-36px_rgb(37_99_235/0.55),24px_30px_80px_-36px_rgb(225_29_72/0.6)]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(1.5rem-1px)] bg-zinc-950 shadow-2xl shadow-black/20 dark:shadow-black/60">
        <motion.img
          src="/Rakshith.png"
          alt="Portrait of Rakshith Ignatius R"
          width={1672}
          height={941}
          fetchPriority="high"
          decoding="async"
          style={{ y: imageY }}
          className="absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover object-top"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
        />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 font-mono text-[11px] tracking-widest text-white/75 uppercase">
          <span>QA · AI · Web</span>
          <span>BLR</span>
        </div>
      </div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 30, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1, ease, delay: 0.7 }}
        className="absolute -bottom-8 -left-3 w-[min(19rem,85vw)] rounded-2xl border border-zinc-800 bg-zinc-950/95 p-4 font-mono text-[11px] leading-relaxed text-zinc-400 shadow-2xl shadow-black/30 backdrop-blur sm:-left-10"
      >
        <div className="mb-2 flex gap-1.5">
          <span className="size-2.5 rounded-full bg-blue-500" />
          <span className="size-2.5 rounded-full bg-zinc-600" />
          <span className="size-2.5 rounded-full bg-rose-500" />
        </div>
        <p className="text-zinc-500">$ pytest -n auto --alluredir=reports</p>
        {testLines.map((line, i) => (
          <motion.p
            key={line.name}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1 + i * 0.18 }}
            className="truncate text-zinc-200"
          >
            <span className="text-emerald-400">PASSED</span> {line.name}
          </motion.p>
        ))}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.1 }}
          className="mt-1 font-semibold text-emerald-400"
        >
          ✓ quality gate passed<span className="caret">▍</span>
        </motion.p>
      </motion.div>
    </div>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const m = reduceMotion ? 0 : 1

  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, 220 * m])
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -200 * m])
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -140 * m])
  const bodyY = useTransform(scrollYProgress, [0, 1], [0, -90 * m])
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -240 * m])
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduceMotion ? 1 : 0.92])
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0])

  return (
    <section ref={ref} id="home" className="relative min-h-screen overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[8%] -left-[18%] size-[46rem] rounded-full bg-[radial-gradient(circle,rgb(37_99_235/0.15),transparent_65%)] dark:bg-[radial-gradient(circle,rgb(37_99_235/0.18),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[2%] -right-[16%] size-[48rem] rounded-full bg-[radial-gradient(circle,rgb(225_29_72/0.13),transparent_65%)] dark:bg-[radial-gradient(circle,rgb(225_29_72/0.17),transparent_65%)]"
      />

      <motion.svg
        aria-hidden="true"
        style={{ y: watermarkY }}
        viewBox="0 0 1600 240"
        preserveAspectRatio="xMidYMid meet"
        className="pointer-events-none absolute inset-x-0 top-[3%] w-full select-none [@media(max-height:820px)]:top-[1%]"
      >
        <defs>
          <linearGradient id="watermark-stroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#E11D48" />
          </linearGradient>
        </defs>
        <text
          x="50%"
          y="190"
          textAnchor="middle"
          fill="none"
          stroke="url(#watermark-stroke)"
          strokeWidth="1.2"
          strokeOpacity="0.3"
          className="font-display"
          style={{ fontSize: 200, fontWeight: 300, letterSpacing: '-0.04em' }}
        >
          BUILD · TEST · SHIP
        </text>
      </motion.svg>


      <motion.div
        style={{ scale, opacity }}
        className="relative mx-auto grid min-h-screen max-w-6xl origin-top items-center gap-16 px-6 pt-28 pb-36 lg:grid-cols-[1.25fr_1fr] lg:gap-20 [@media(max-height:820px)]:pt-20 [@media(max-height:820px)]:pb-32"
      >
        <div>
          <motion.div style={{ y: badgeY }}>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0}
              className="inline-flex items-center gap-2.5 rounded-full border border-emerald-200 bg-emerald-50/80 py-1.5 pr-4 pl-3 text-sm font-medium text-emerald-800 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300"
            >
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
              </span>
              Open to Work &amp; Collaborate
            </motion.div>
          </motion.div>

          <motion.div style={{ y: headlineY }}>
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="mt-7 text-5xl leading-[0.95] font-bold sm:text-7xl lg:text-[5.5rem] [@media(max-height:820px)]:mt-5 [@media(max-height:820px)]:lg:text-[4.25rem]"
            >
              Rakshith
              <br />
              <span className="text-accent">Ignatius R</span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-6 max-w-xl font-display text-xl leading-snug font-medium tracking-[-0.025em] text-balance text-zinc-800 sm:text-2xl dark:text-zinc-200"
            >
              {profile.tagline}
            </motion.p>
          </motion.div>

          <motion.div style={{ y: bodyY }}>
            <motion.ul
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-zinc-500 dark:text-zinc-400"
            >
              <li className="flex items-center gap-1.5">
                <MapPin size={14} /> {profile.location}
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className="flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-white">
                  <Mail size={14} /> {profile.email}
                </a>
              </li>
              <li>
                <a href={profile.phoneHref} className="flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-white">
                  <Phone size={14} /> {profile.phone}
                </a>
              </li>
            </motion.ul>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-7 max-w-xl text-base leading-relaxed [@media(max-height:820px)]:mt-5 [@media(max-height:820px)]:text-[15px] text-zinc-600 dark:text-zinc-400"
            >
              {profile.summary}
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={5}
              className="mt-9 flex flex-wrap gap-3 [@media(max-height:820px)]:mt-7"
            >
              <motion.a
                href={profile.resume}
                download
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
              >
                <Download size={16} /> Download Resume
              </motion.a>
              <motion.button
                type="button"
                onClick={() => scrollToTarget('#projects')}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                className="btn-secondary group inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
              >
                View Projects
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          style={{ y: portraitY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease, delay: 0.3 }}
          className="pb-10"
        >
          <Portrait progress={scrollYProgress} intensity={m} />
        </motion.div>
      </motion.div>
    </section>
  )
}
