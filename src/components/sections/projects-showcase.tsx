'use client'

import { Accent } from '@/components/ui/accent'
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Pause, Play, X } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { portfolioData, projectSlug, type PortfolioProject } from '@/data/portfolio'
import { FeaturedClientProject } from '@/components/sections/featured-client-project'
import { SectionHeader } from '@/components/ui/section-header'
import styles from './projects-showcase.module.css'

type Project = { project: PortfolioProject; image: string; index: number }
type Filter = 'All' | 'Full Stack' | 'Frontend' | 'Automation' | 'E-Commerce'
const filters: Filter[] = ['All', 'Full Stack', 'Frontend', 'Automation', 'E-Commerce']

// Categories can overlap; they are derived from the existing project facts.
function matchesFilter({ project }: Project, filter: Filter) {
  if (filter === 'All') return true
  const text = `${project.title} ${project.category} ${project.summary} ${project.technologies.join(' ')}`.toLowerCase()
  if (filter === 'Full Stack') return /full.stack|laravel|\bphp\b/.test(text)
  if (filter === 'Frontend') return /landing.page|frontend|front.end|storefront|react|vue|javascript/.test(text)
  if (filter === 'Automation') return /automat/.test(`${project.title} ${project.category}`.toLowerCase())
  return /e.commerce|storefront|marketplace/.test(text)
}

function ProjectLinks({ item, modal = false, duplicate = false }: { item: Project; modal?: boolean; duplicate?: boolean }) {
  const { project } = item
  return (
    <div className={styles.links}>
      {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" tabIndex={duplicate ? -1 : undefined} onMouseDown={(event) => { if (duplicate) event.preventDefault() }} aria-label={`Visit ${project.title} live site`} className={styles.iconLink}><ExternalLink size={17} aria-hidden="true" />{modal && <span>Live site</span>}</a>}
      {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" tabIndex={duplicate ? -1 : undefined} onMouseDown={(event) => { if (duplicate) event.preventDefault() }} aria-label={`View ${project.title} on GitHub`} className={styles.iconLink}><SiGithub size={17} aria-hidden="true" />{modal && <span>GitHub</span>}</a>}
      {modal && <Link href={`/projects/${projectSlug(project.title)}`} className={styles.caseLink}>View case study <ArrowUpRight size={16} aria-hidden="true" /></Link>}
    </div>
  )
}

const ProjectCard = memo(function ProjectCard({ item, onOpen, duplicate = false, displayIndex = item.index }: { item: Project; onOpen: (item: Project) => void; duplicate?: boolean; displayIndex?: number }) {
  const { project, image } = item
  return (
    <article className={styles.card}>
      <button type="button" tabIndex={duplicate ? -1 : undefined} className={styles.cardTrigger} onMouseDown={(event) => { if (duplicate) event.preventDefault() }} onClick={() => onOpen(item)} aria-label={`View details for ${project.title}`} />
      <div className={styles.browser}>
        <div className={styles.browserBar} aria-hidden="true"><span /><span /><span /><small>PROJECT PREVIEW</small></div>
        <div className={styles.image}><Image src={image} alt={`${project.title} project preview`} fill sizes="(max-width: 767px) 85vw, 370px" loading="lazy" /><span className={styles.projectNumber} aria-hidden="true">{String(displayIndex + 1).padStart(2, '0')}</span></div>
      </div>
      <div className={styles.cardBody}>
        <p className={styles.category}>{project.category}</p>
        <h3>{project.title}</h3>
        <p className={styles.summary}>{project.summary}</p>
        <ul className={styles.tags} aria-label={`${project.title} technologies`}>{project.technologies.slice(0, 4).map((tech) => <li key={tech}>{tech}</li>)}</ul>
        <div className={styles.cardFooter}><span>Explore project <ArrowUpRight size={15} aria-hidden="true" /></span><ProjectLinks item={item} duplicate={duplicate} /></div>
      </div>
    </article>
  )
})

function ProjectModal({ item, onClose, reducedMotion }: { item: Project; onClose: () => void; reducedMotion: boolean | null }) {
  const dialogRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); onClose(); return }
      if (event.key !== 'Tab' || !dialogRef.current) return
      const elements = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      if (!elements.length) { event.preventDefault(); return }
      const first = elements[0]
      const last = elements[elements.length - 1]
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => { document.removeEventListener('keydown', onKeyDown); document.body.style.overflow = previousOverflow; previousFocus?.focus() }
  }, [onClose])

  const { project, image } = item
  return createPortal(
    <motion.div className={styles.backdrop} initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <motion.div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="project-modal-title" tabIndex={-1} className={styles.modal} initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }} transition={{ duration: 0.2 }}>
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close project details"><X size={20} /></button>
        <div className={styles.modalImage}><Image src={image} alt={`${project.title} project preview`} fill sizes="(max-width: 767px) 92vw, 850px" /></div>
        <div className={styles.modalBody}>
          <p className={styles.category}>{project.category}</p>
          <h2 id="project-modal-title">{project.title}</h2>
          {'role' in project && project.role && <p className={styles.role}>{project.role}</p>}
          <p className={styles.description}>{project.description}</p>
          <ul className={styles.tags} aria-label="All project technologies">{project.technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul>
          <ProjectLinks item={item} modal />
        </div>
      </motion.div>
    </motion.div>, document.body
  )
}

export function ProjectsShowcase() {
  const featuredClient = portfolioData.projects.find((project) => project.clientProject)
  const projects = useMemo(() => portfolioData.projects.filter((project) => project !== featuredClient).map((project, index) => ({ project, image: project.image, index })), [featuredClient])
  const [filter, setFilter] = useState<Filter>('All')
  const [active, setActive] = useState(0)
  const [selected, setSelected] = useState<Project | null>(null)
  const [paused, setPaused] = useState(false)
  const [viewportWidth, setViewportWidth] = useState(0)
  useEffect(() => {
    const update = () => setViewportWidth(window.innerWidth)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  const reducedMotion = useReducedMotion()
  const mobileRef = useRef<HTMLDivElement>(null)
  const filtered = useMemo(() => projects.filter((item) => matchesFilter(item, filter)), [projects, filter])
  const openProject = useCallback((item: Project) => setSelected(item), [])
  const closeProject = useCallback(() => setSelected(null), [])
  const split = Math.ceil(filtered.length / 2)
  const rows = [filtered.slice(0, split), filtered.slice(split)]

  useEffect(() => {
    const root = mobileRef.current
    if (!root) return
    const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-project-index]'))
    const ratios = new Map<Element, number>()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => ratios.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0))
      const visible = Array.from(ratios.entries()).sort((a, b) => b[1] - a[1])[0]
      if (visible && visible[1] > 0) setActive(Number((visible[0] as HTMLElement).dataset.projectIndex))
    }, { root, threshold: [0.5, 0.75, 0.95] })
    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [filtered])

  useEffect(() => {
    // Reset after the filtered cards have been rendered, not before the DOM updates.
    const frame = requestAnimationFrame(() => mobileRef.current?.scrollTo({ left: 0, behavior: 'instant' }))
    return () => cancelAnimationFrame(frame)
  }, [filter])

  const chooseFilter = (next: Filter) => {
    setFilter(next)
    setActive(0)
    mobileRef.current?.scrollTo({ left: 0, behavior: 'instant' })
  }

  const goToProject = (index: number) => {
    mobileRef.current?.querySelectorAll<HTMLElement>('[data-project-index]')[index]?.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'nearest', inline: 'center' })
  }

  return (
    <section id="projects" className={`section project-gallery ${styles.showcase}`} aria-labelledby="projects-heading">
      <div className="shell">
        <SectionHeader id="projects-heading" label="Selected work" title={<>What I <Accent>build.</Accent></>} subtitle="Thoughtful digital products, from the first idea to the details that make them work." />
        {featuredClient && <FeaturedClientProject project={featuredClient} />}
        <div className={styles.toolbar}>
          <div className={styles.filters} role="group" aria-label="Filter projects">{filters.map((option) => <button key={option} type="button" aria-pressed={filter === option} onClick={() => chooseFilter(option)}>{option}</button>)}</div>
          <div className={styles.collection}><span /> {String(filtered.length).padStart(2, '0')} PROJECTS <span className={styles.collectionLine} /> THE COLLECTION</div>
        </div>
      </div>

      <div className={styles.desktop}>
        {filtered.length < 6 ? <motion.div layout={!reducedMotion} className={`${styles.staticGrid} shell`}>{filtered.map((item) => <motion.div layout={!reducedMotion} key={item.project.title}><ProjectCard item={item} onOpen={openProject} /></motion.div>)}</motion.div> : <>
          <div className={`${styles.marquees} ${paused ? styles.paused : ''}`}>
            {rows.map((row, rowIndex) => <div key={rowIndex} className={styles.row} tabIndex={0} aria-label={`Project row ${rowIndex + 1}; scroll horizontally when motion is reduced`}>
              <div className={`${styles.track} ${rowIndex === 1 ? styles.reverse : ''}`}>
                {[0, 1].map((group) => <div key={group} className={`${styles.group} ${group ? styles.duplicate : ''}`} aria-hidden={group ? true : undefined}>
                  {Array.from({ length: Math.max(1, Math.ceil(viewportWidth / (row.length * 366))) }, (_, copy) => row.map((item) => <div className={`${styles.marqueeCard} ${copy ? styles.duplicate : ''}`} key={`${copy}-${item.project.title}`} aria-hidden={group || copy ? true : undefined}><ProjectCard item={item} onOpen={openProject} duplicate={Boolean(group || copy)} /></div>))}
                </div>)} 
              </div>
            </div>)}
          </div>
          {!reducedMotion && <div className={`${styles.desktopControls} shell`}><button type="button" onClick={() => setPaused((value) => !value)}>{paused ? <Play size={15} /> : <Pause size={15} />}{paused ? 'Play motion' : 'Pause motion'}</button><span>HOVER TO PAUSE · SELECT A PROJECT TO EXPLORE</span></div>}
        </>}
      </div>

      <div className={styles.mobile}>
        {filtered.length > 0 && <div className={styles.mobileIntro}><span>THE COLLECTION</span><span>SWIPE TO EXPLORE <ArrowRight size={14} aria-hidden="true" /></span></div>}
        <div ref={mobileRef} className={styles.mobileTrack} role="region" aria-label="Swipe to browse projects" tabIndex={0}>
          {filtered.map((item, index) => <motion.div layout={!reducedMotion} className={styles.mobileCard} data-project-index={index} key={item.project.title}><ProjectCard item={item} onOpen={openProject} displayIndex={index} /></motion.div>)}
        </div>
        {filtered.length > 0 && <div className={styles.mobileControls}>
          <span className={styles.mobileCount} aria-live="polite">{String(active + 1).padStart(2, '0')} <span>/ {String(filtered.length).padStart(2, '0')}</span></span>
          <span className={styles.mobileProgress} aria-hidden="true"><span style={{ width: `${((active + 1) / filtered.length) * 100}%` }} /></span>
          <div className={styles.mobileArrows}>
            <button type="button" aria-label="Previous project" disabled={active === 0} onClick={() => goToProject(active - 1)}><ArrowLeft size={18} aria-hidden="true" /></button>
            <button type="button" aria-label="Next project" disabled={active >= filtered.length - 1} onClick={() => goToProject(active + 1)}><ArrowRight size={18} aria-hidden="true" /></button>
          </div>
        </div>}
      </div>
      {filtered.length === 0 && <p className={`${styles.empty} shell`}>No projects in this category yet.</p>}
      <AnimatePresence>{selected && <ProjectModal key={selected.project.title} item={selected} onClose={closeProject} reducedMotion={reducedMotion} />}</AnimatePresence>
    </section>
  )
}
