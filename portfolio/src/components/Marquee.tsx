import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'
import { useRef } from 'react'

const wrap = (min: number, max: number, value: number) => {
  const range = max - min
  return ((((value - min) % range) + range) % range) + min
}

type RowProps = {
  items: string[]
  baseVelocity: number
  variant: 'solid' | 'outline'
}

function MarqueeRow({ items, baseVelocity, variant }: RowProps) {
  const reduceMotion = useReducedMotion()
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false })
  const x = useTransform(baseX, (v) => `${wrap(-50, -25, v)}%`)
  const direction = useRef(1)
  const paused = useRef(false)

  useAnimationFrame((_, delta) => {
    if (reduceMotion || paused.current) return
    const factor = velocityFactor.get()
    if (factor < 0) direction.current = -1
    else if (factor > 0) direction.current = 1
    let moveBy = direction.current * baseVelocity * (delta / 1000)
    moveBy += direction.current * moveBy * factor
    baseX.set(baseX.get() + moveBy)
  })

  const chunk = (
    <span className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <span key={`${item}-${i}`} className="flex items-center">
          <span className="px-6">{item}</span>
          <span aria-hidden="true" className={i % 2 === 0 ? 'text-[#3B82F6]' : 'text-[#F43F5E]'}>
            ✦
          </span>
        </span>
      ))}
    </span>
  )

  const rowClass =
    variant === 'solid'
      ? 'bg-solid shadow-[0_20px_60px_-25px_rgb(225_29_72/0.45)]'
      : 'border-y border-zinc-200 bg-white/90 text-ink dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-100'

  return (
    <div
      className={`flex overflow-hidden py-3.5 whitespace-nowrap ${rowClass}`}
      onMouseEnter={() => {
        paused.current = true
      }}
      onMouseLeave={() => {
        paused.current = false
      }}
    >
      <motion.div
        className="flex font-mono text-sm font-medium tracking-[0.25em] uppercase sm:text-base"
        style={{ x }}
      >
        {chunk}
        {chunk}
        {chunk}
        {chunk}
      </motion.div>
    </div>
  )
}

type MarqueeProps = {
  label: string
  secondary?: string[]
}

export function Marquee({ label, secondary }: MarqueeProps) {
  const primaryItems = [label, label, label, label]
  const secondaryItems = secondary ?? ['Build', 'Break', 'Learn', 'Repeat']

  return (
    <div aria-hidden="true" className="relative z-10 h-44 overflow-hidden select-none sm:h-52">
      <div className="absolute inset-x-[-4rem] top-1/2 -translate-y-1/2 rotate-[2.5deg]">
        <MarqueeRow items={secondaryItems} baseVelocity={2.2} variant="outline" />
      </div>
      <div className="absolute inset-x-[-4rem] top-1/2 z-10 -translate-y-1/2 -rotate-[3deg]">
        <MarqueeRow items={primaryItems} baseVelocity={-2.2} variant="solid" />
      </div>
    </div>
  )
}
