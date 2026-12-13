'use client'

import { Accent } from '@/components/ui/accent'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Pause, Play } from 'lucide-react'
import { portfolioData, projectSlug } from '@/data/portfolio'
import { projectCovers } from '@/data/project-covers'

const SLIDE_DELAY = 1000
const motionQuery = '(prefers-reduced-motion: reduce)'

function subscribeToMotion(callback: () => void) {
  const media = window.matchMedia(motionQuery)
  media.addEventListener('change', callback)
  return () => media.removeEventListener('change', callback)
}

function prefersReducedMotion() {
  return window.matchMedia(motionQuery).matches
}

export function ProjectGallery() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [inView, setInView] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)
  const [announcement, setAnnouncement] = useState('')
  const sectionRef = useRef<HTMLElement>(null)
  const indexRef = useRef<HTMLDivElement>(null)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const reducedMotion = useSyncExternalStore(subscribeToMotion, prefersReducedMotion, () => true)
  const projects = portfolioData.projects
  const project = projects[active]
  const isPlaying = !paused && !reducedMotion
  const isRunning = isPlaying && inView && pageVisible && !hovered && !focused

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 })
    observer.observe(section)
    const updateVisibility = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', updateVisibility)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', updateVisibility)
    }
  }, [])

  useEffect(() => {
    if (!isRunning) return
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % projects.length), SLIDE_DELAY)
    return () => window.clearTimeout(timer)
  }, [active, isRunning, projects.length])

  useEffect(() => {
    const track = indexRef.current
    const selected = track?.querySelector<HTMLElement>('[aria-current="true"]')
    if (!track || !selected || !inView) return
    const trackBounds = track.getBoundingClientRect()
    const selectedBounds = selected.getBoundingClientRect()
    const offset = selectedBounds.left + selectedBounds.width / 2 - (trackBounds.left + trackBounds.width / 2)
    track.scrollTo({ left: track.scrollLeft + offset, behavior: reducedMotion || active === 0 ? 'auto' : 'smooth' })
  }, [active, inView, reducedMotion])

  const selectProject = (index: number) => {
    const next = (index + projects.length) % projects.length
    setActive(next)
    setAnnouncement(`Project ${next + 1} of ${projects.length}: ${projects[next].title}`)
  }

  return (
    <section id="projects" ref={sectionRef} className="section project-gallery work" aria-labelledby="showcase-heading">
      <div className="shell">
        <div className="work__heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="showcase-heading" className="section-title display">A closer look at<br />what I <Accent>build.</Accent></h2>
          </div>
          <div className="work__heading-note"><span>THE WORK / {String(projects.length).padStart(2, '0')}</span><p>A selection of thoughtful digital products, built from the inside out.</p></div>
        </div>

        <div
          className="work__carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected projects"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}
        >
          <div className="work__toolbar">
            <div className="work__toolbar-label"><span /> FEATURED PROJECT <strong>{String(active + 1).padStart(2, '0')} <i>/</i> {String(projects.length).padStart(2, '0')}</strong></div>
            <div className="work__controls">
              {!reducedMotion && <button type="button" className="work__pause" onClick={() => setPaused((value) => !value)} aria-label={paused ? 'Start automatic slideshow' : 'Pause automatic slideshow'} title={paused ? 'Play slideshow' : 'Pause slideshow'}>{paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}</button>}
              <button type="button" onClick={() => selectProject(active - 1)} aria-label="Previous project"><ArrowLeft size={18} /></button>
              <button type="button" onClick={() => selectProject(active + 1)} aria-label="Next project"><ArrowRight size={18} /></button>
            </div>
          </div>
          <div className="work__feature" role="group" aria-roledescription="slide" aria-label={`${active + 1} of ${projects.length}`} onTouchStart={(event) => { touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY } }} onTouchEnd={(event) => {
            if (!touchStart.current) return
            const dx = event.changedTouches[0].clientX - touchStart.current.x
            const dy = event.changedTouches[0].clientY - touchStart.current.y
            if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.3) selectProject(active + (dx < 0 ? 1 : -1))
            touchStart.current = null
          }} onTouchCancel={() => { touchStart.current = null }}>
            <div key={project.title} className="work__details">
              <p className="work__category"><span /> {project.category}</p>
              <h3 className={`display${project.title.length > 55 ? ' work__title--long' : ''}`}>{project.title}</h3>
              {project.role && <p className="work__role">{project.role}</p>}
              <p className="work__summary">{project.summary}</p>
              <div className="work__tags" aria-label="Project technologies">{project.technologies.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}{project.technologies.length > 4 && <span>+{project.technologies.length - 4}</span>}</div>
              <div className="work__links"><Link prefetch={false} href={`/projects/${projectSlug(project.title)}`}>Explore project <ArrowUpRight size={16} /></Link>{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">{project.liveLabel ?? 'Live site'} <ExternalLink size={14} /></a>}{project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">{project.githubLabel ?? 'GitHub'} <ArrowUpRight size={14} /></a>}</div>
            </div>
            <div className="work__visual">
              <div className="work__browser"><span><i /><i /><i /></span><span>PROJECT PREVIEW</span><ArrowUpRight size={15} aria-hidden="true" /></div>
              <Link prefetch={false} href={`/projects/${projectSlug(project.title)}`} className="work__image" aria-label={`View ${project.title} case study`}>
                <Image key={projectCovers[active]} src={projectCovers[active]} alt={`${project.title} project preview`} fill sizes="(max-width: 760px) 90vw, (max-width: 1100px) 50vw, 650px" className="work__image-content" />
                {isRunning && <Image key={`next-${active}`} src={projectCovers[(active + 1) % projects.length]} alt="" aria-hidden="true" fill loading="eager" sizes="(max-width: 760px) 90vw, (max-width: 1100px) 50vw, 650px" className="work__preload" />}
              </Link>
              <div className="work__visual-caption"><span>SELECTED WORK</span><span>{String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span></div>
            </div>
          </div>
          <div className="work__progress" aria-hidden="true"><span key={`${active}-${isRunning}`} className={isRunning ? 'is-running' : ''} /></div>
          <div className="work__index-heading"><span>EXPLORE THE COLLECTION</span><span>SCROLL TO BROWSE <ArrowRight size={14} aria-hidden="true" /></span></div>
          <div ref={indexRef} className="work__index" aria-label="Choose a project">
            {projects.map((item, index) => <button key={item.title} type="button" className={index === active ? 'is-active' : ''} aria-label={`Show project ${index + 1}: ${item.title}`} aria-current={index === active ? 'true' : undefined} onClick={() => selectProject(index)}><span>{String(index + 1).padStart(2, '0')}</span><strong>{item.title}</strong><ArrowUpRight size={15} aria-hidden="true" /></button>)}
          </div>
          <p className="sr-only" aria-live="polite" aria-atomic="true">{announcement}</p>
        </div>
      </div>
    </section>
  )
}
