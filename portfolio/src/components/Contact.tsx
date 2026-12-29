import { AnimatePresence, motion } from 'framer-motion'
import { CircleCheck, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { profile } from '../data/content'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const inputClass =
  'w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3.5 text-[15px] outline-none transition-[border-color,box-shadow] placeholder:text-zinc-400 focus:border-blue-500/70 focus:ring-4 focus:ring-blue-500/15 dark:border-white/10 dark:bg-white/5 dark:focus:border-blue-500/70'

const channels = [
  { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: profile.phone, href: profile.phoneHref },
  { icon: MapPin, label: profile.location },
]

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (!sent) return
    const timer = window.setTimeout(() => setSent(false), 4500)
    return () => window.clearTimeout(timer)
  }, [sent])

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="relative z-10 mx-auto max-w-6xl px-6 py-28">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHeading
            index="06"
            eyebrow="Contact"
            title={
              <>
                Let’s build something <span className="text-accent">reliable</span>
              </>
            }
            description="I take pleasure in meeting new people, discussing forgotten or unfinished projects, and exploring how AI, test automation, and RAG are shaping the future."
          />
          <Reveal delay={0.1}>
            <ul className="mt-10 space-y-3">
              {channels.map(({ icon: Icon, label, href }) => {
                const inner = (
                  <>
                    <span className="flex size-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-blue-600 dark:border-white/10 dark:bg-white/5 dark:text-blue-400">
                      <Icon size={17} />
                    </span>
                    <span className="font-mono text-sm">{label}</span>
                  </>
                )
                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} className="flex items-center gap-4 hover:text-zinc-950 dark:hover:text-white">
                        {inner}
                      </a>
                    ) : (
                      <span className="flex items-center gap-4">{inner}</span>
                    )}
                  </li>
                )
              })}
            </ul>
            <div className="mt-8 flex gap-3">
              {[
                { label: 'GitHub', href: profile.github, Icon: GithubIcon },
                { label: 'LinkedIn', href: profile.linkedin, Icon: LinkedinIcon },
              ].map(({ label, href, Icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  whileHover={{ y: -4, rotate: -6 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 14 }}
                  className="btn-secondary flex size-11 items-center justify-center rounded-full"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <form onSubmit={handleSubmit} className="card-surface space-y-4 p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block font-mono text-xs tracking-wider text-zinc-500 uppercase">Name</span>
                <input
                  required
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className={inputClass}
                />
              </label>
              <label className="block">
                <span className="mb-2 block font-mono text-xs tracking-wider text-zinc-500 uppercase">Email</span>
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className={inputClass}
                />
              </label>
            </div>
            <label className="block">
              <span className="mb-2 block font-mono text-xs tracking-wider text-zinc-500 uppercase">Message</span>
              <textarea
                required
                name="message"
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project, role or idea…"
                className={`${inputClass} resize-none`}
              />
            </label>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              className="btn-primary inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold sm:w-auto"
            >
              Send Message <Send size={15} />
            </motion.button>
          </form>
        </Reveal>
      </div>

      <AnimatePresence>
        {sent && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: -24, x: '-50%', scale: 0.95 }}
            animate={{ opacity: 1, y: 0, x: '-50%', scale: 1 }}
            exit={{ opacity: 0, y: -16, x: '-50%', scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 380, damping: 26 }}
            className="fixed top-6 left-1/2 z-[70] flex items-center gap-3 rounded-2xl border border-blue-200 bg-white px-5 py-3.5 shadow-xl dark:border-blue-500/20 dark:bg-zinc-900"
          >
            <CircleCheck size={20} className="text-blue-500" />
            <div>
              <p className="text-sm font-semibold">Message drafted!</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Your email app is opening with everything filled in.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
