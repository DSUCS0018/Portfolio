import { MotionConfig, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { Articles } from './components/Articles'
import { Contact } from './components/Contact'
import { Credentials } from './components/Credentials'
import { Dock } from './components/Dock'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { ProjectModal } from './components/ProjectModal'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import type { Project } from './data/content'
import { initSmoothScroll } from './lib/scroll'

export default function App() {
  const reduceMotion = useReducedMotion()
  const [explaining, setExplaining] = useState<Project | null>(null)
  const closeExplainer = useCallback(() => setExplaining(null), [])

  useEffect(() => {
    if (reduceMotion) return
    return initSmoothScroll()
  }, [reduceMotion])

  return (
    <MotionConfig reducedMotion="user">
      <main>
        <Hero />
        <Skills />
        <Marquee label="Projects" secondary={['Quality Gates', 'Automation', 'AI Pipelines', 'Full-Stack']} />
        <Projects onExplain={setExplaining} />
        <Marquee label="Experience" secondary={['Test', 'Ship', 'Measure', 'Iterate']} />
        <Experience />
        <Marquee label="Articles" secondary={['Quantum', 'Neuroscience', 'Curiosity', 'Writing']} />
        <Articles />
        <Credentials />
        <Marquee label="Contact" />
        <Contact />
      </main>
      <Footer />
      <Dock />
      <ProjectModal project={explaining} onClose={closeExplainer} />
    </MotionConfig>
  )
}
