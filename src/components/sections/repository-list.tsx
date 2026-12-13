'use client'

import { memo, useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react'
import { AnimatePresence, motion, useIsPresent } from 'motion/react'
import { ArrowDown, ArrowUpRight, ExternalLink } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { portfolioData, projectSlug, type PortfolioProject } from '@/data/portfolio'
import styles from './repository-list.module.css'

type ProjectAccent = 'cyan' | 'violet' | 'amber' | 'rose' | 'teal'

type RepositoryProject = {
  id: string
  title: string
  shortName: string
  subtitle?: string
  type?: string
  description: string
  technologies: readonly string[]
  accent: ProjectAccent
  initials: string
  githubUrl?: string
  liveUrl?: string
  doiUrl?: string
  badge?: string
  role?: string
}

const projectBySlug = (slug: string): PortfolioProject => {
  const project = portfolioData.projects.find((item) => projectSlug(item.title) === slug)
  if (!project) throw new Error(`Missing portfolio project: ${slug}`)
  return project
}

const optionalUrl = (url: string | undefined) => url?.trim() || undefined

const securex = projectBySlug('securex-cctv-and-security-service-management-system')
const campus = projectBySlug('ai-smart-campus-system')
const sera = projectBySlug('sera-gur-date-palm-jaggery-landing-page')
const aurelia = projectBySlug('aurelia-maison-paris-luxury-e-commerce-platform')
const dialed = projectBySlug('dialed-coffee-coffee-landing-page')

const projects: readonly RepositoryProject[] = [
  {
    id: 'securex',
    title: 'SecureX',
    shortName: 'SecureX',
    subtitle: 'CCTV & Security Service Management System',
    type: securex.category,
    description: 'Security workflows for authentication, bookings, conflict detection, and invoices.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'Google OAuth 2.0'],
    accent: 'cyan',
    initials: 'SX',
    githubUrl: optionalUrl(securex.githubUrl),
    liveUrl: optionalUrl(securex.liveUrl),
    doiUrl: optionalUrl(portfolioData.publications.find((item) => item.projectTitle === securex.title)?.url),
    badge: 'Zenodo published · DOI',
  },
  {
    id: 'ai-smart-campus',
    title: 'AI Smart Campus System',
    shortName: 'AI Smart Campus',
    type: campus.category,
    description: 'Role-based university platform for academic tools, student monitoring, and AI assistance.',
    technologies: ['React', 'Vite', 'Laravel 12', 'Sanctum', 'Gemini API'],
    accent: 'violet',
    initials: 'SC',
    githubUrl: 'https://github.com/nazmusshakib878/CSE4204-8A-T07-ai-smart-campus-system',
    liveUrl: optionalUrl(campus.liveUrl),
    badge: 'Live demo',
    role: 'Team lead',
  },
  {
    id: 'sera-gur',
    title: 'Sera Gur — Date Palm Jaggery Landing Page',
    shortName: 'Sera Gur',
    subtitle: 'Date Palm Jaggery Landing Page',
    type: sera.category,
    description: 'Bengali jaggery storefront with product listings, ordering, and an illustrated origin story.',
    technologies: ['Next.js', 'Express.js', 'Vercel'],
    accent: 'amber',
    initials: 'SG',
    liveUrl: optionalUrl(sera.liveUrl),
  },
  {
    id: 'aurelia-maison-paris',
    title: 'Aurelia Maison Paris — Luxury E-Commerce & Admin Suite',
    shortName: 'Aurelia',
    subtitle: 'Luxury E-Commerce & Admin Suite',
    type: aurelia.category,
    description: 'Luxury storefront and admin suite for products, inventory, orders, CRM, and analytics.',
    technologies: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase'],
    accent: 'rose',
    initials: 'AM',
    githubUrl: optionalUrl(aurelia.githubUrl),
    liveUrl: optionalUrl(aurelia.liveUrl),
    role: aurelia.role,
  },
  {
    id: 'dialed-coffee',
    title: 'Dialed Coffee — Coffee Landing Page',
    shortName: 'Dialed Coffee',
    subtitle: 'Coffee Landing Page',
    type: dialed.category,
    description: 'Responsive cold-brew landing page for variants, catalogue, and ingredient details.',
    technologies: ['Responsive design', 'Vercel'],
    accent: 'teal',
    initials: 'DC',
    liveUrl: optionalUrl(dialed.liveUrl),
  },
]

const backendProjects = projects.slice(0, 2)
const designProjects = projects.slice(2)
const panelId = 'repository-project-panel'
const tabId = (id: string) => `repository-project-tab-${id}`
const mobilePanelId = (id: string) => `repository-mobile-panel-${id}`

function usePrefersReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setReducedMotion(preference.matches)
    updatePreference()
    preference.addEventListener('change', updatePreference)
    return () => preference.removeEventListener('change', updatePreference)
  }, [])

  return reducedMotion
}

function useSpotlight(disabled: boolean) {
  const panelRef = useRef<HTMLDivElement | null>(null)
  const frameRef = useRef<number | null>(null)

  const onPointerMove = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    if (disabled || event.pointerType !== 'mouse' || window.matchMedia('(hover: none)').matches) return

    const target = event.currentTarget
    const bounds = target.getBoundingClientRect()
    const x = `${event.clientX - bounds.left}px`
    const y = `${event.clientY - bounds.top}px`
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
    frameRef.current = requestAnimationFrame(() => {
      target.style.setProperty('--spotlight-x', x)
      target.style.setProperty('--spotlight-y', y)
    })
  }, [disabled])

  const onPointerLeave = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    if (disabled) return
    const target = event.currentTarget
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
    frameRef.current = requestAnimationFrame(() => {
      target.style.setProperty('--spotlight-x', '50%')
      target.style.setProperty('--spotlight-y', '50%')
    })
  }, [disabled])

  useEffect(() => () => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
  }, [])

  return { panelRef, onPointerMove, onPointerLeave }
}

function ProjectMeta({ project, includeRole = true }: { project: RepositoryProject; includeRole?: boolean }) {
  if (!project.badge && !(includeRole && project.role)) return null

  return (
    <div className={styles.meta}>
      {project.badge && <span className={styles.badge}>{project.badge}</span>}
      {includeRole && project.role && <span className={styles.role}>{project.role}</span>}
    </div>
  )
}

function ProjectOverview({ project }: { project: RepositoryProject }) {
  const items = [
    { label: 'Type', value: project.type },
    { label: 'Stack', value: project.technologies.join(' · ') || undefined },
    { label: 'Role', value: project.role },
  ].filter((item): item is { label: string; value: string } => Boolean(item.value))

  if (!items.length) return null

  return (
    <dl className={styles.overview}>
      {items.map((item) => (
        <div className={styles.overviewItem} key={item.label}>
          <dt className={styles.overviewLabel}>{item.label}</dt>
          <dd className={styles.overviewValue}>{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

function TechnologyChips({ project }: { project: RepositoryProject }) {
  return (
    <ul className={styles.chips} aria-label={`${project.title} technologies`}>
      {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
    </ul>
  )
}

function ProjectActions({ project }: { project: RepositoryProject }) {
  const primary = project.liveUrl
    ? { label: 'Live', href: project.liveUrl, icon: <ExternalLink aria-hidden="true" size={16} /> }
    : project.githubUrl
      ? { label: 'Code', href: project.githubUrl, icon: <SiGithub aria-hidden="true" size={16} /> }
      : null
  const secondaryCode = project.liveUrl && project.githubUrl ? project.githubUrl : undefined
  if (!primary && !secondaryCode && !project.doiUrl) return null

  return (
    <div className={styles.actions}>
      {primary && (
        <a className={styles.primaryAction} href={primary.href} target="_blank" rel="noopener noreferrer" aria-label={`${primary.label}: ${project.title}`}>
          {primary.icon}<span>{primary.label}</span><ArrowUpRight aria-hidden="true" size={15} />
        </a>
      )}
      {secondaryCode && (
        <a className={styles.secondaryAction} href={secondaryCode} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} code on GitHub`}>
          <SiGithub aria-hidden="true" size={16} /><span>Code</span><ArrowUpRight aria-hidden="true" size={15} />
        </a>
      )}
      {project.doiUrl && (
        <a className={styles.doiLink} href={project.doiUrl} target="_blank" rel="noopener noreferrer" aria-label={`Read ${project.title} publication on Zenodo`}>
          DOI <ArrowUpRight aria-hidden="true" size={13} />
        </a>
      )}
    </div>
  )
}

const ProjectIndexRow = memo(function ProjectIndexRow({
  project,
  index,
  active,
  onActivate,
}: {
  project: RepositoryProject
  index: number
  active: boolean
  onActivate: (id: string) => void
}) {
  const intentRef = useRef<{ timer: ReturnType<typeof setTimeout>; source: 'pointer' | 'focus' } | null>(null)

  const clearIntent = useCallback((source?: 'pointer' | 'focus') => {
    const pending = intentRef.current
    if (!pending || (source && pending.source !== source)) return
    clearTimeout(pending.timer)
    intentRef.current = null
  }, [])

  const scheduleActivation = useCallback((source: 'pointer' | 'focus') => {
    clearIntent()
    const timer = setTimeout(() => {
      intentRef.current = null
      onActivate(project.id)
    }, 150)
    intentRef.current = { timer, source }
  }, [clearIntent, onActivate, project.id])

  useEffect(() => () => clearIntent(), [clearIntent])

  return (
    <button
      id={tabId(project.id)}
      type="button"
      role="tab"
      aria-selected={active}
      aria-controls={panelId}
      tabIndex={active ? 0 : -1}
      data-project-id={project.id}
      className={`${styles.indexRow} ${active ? styles.activeIndexRow : ''}`}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') scheduleActivation('pointer')
      }}
      onPointerLeave={() => clearIntent('pointer')}
      onFocus={() => scheduleActivation('focus')}
      onBlur={() => clearIntent('focus')}
      onClick={() => {
        clearIntent()
        onActivate(project.id)
      }}
    >
      <span className={styles.indexNumber} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      <span className={styles.indexName}>{project.shortName}</span>
      <ArrowUpRight className={styles.indexArrow} aria-hidden="true" size={20} />
    </button>
  )
})

const ProjectDetailContent = memo(function ProjectDetailContent({
  project,
  reducedMotion,
}: {
  project: RepositoryProject
  reducedMotion: boolean
}) {
  const isPresent = useIsPresent()
  const displayTitle = project.subtitle ? project.title.split(' — ')[0] : project.title
  return (
    <motion.div
      className={styles.detailContent}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reducedMotion ? 0 : -5 }}
      transition={{ duration: reducedMotion ? 0 : 0.25, ease: 'easeOut' }}
      aria-hidden={!isPresent}
      inert={!isPresent}
    >
      <ProjectMeta project={project} includeRole={false} />
      <h3 className={styles.detailTitle}>{displayTitle}</h3>
      {project.subtitle && <p className={styles.detailSubtitle}>{project.subtitle}</p>}
      <p className={styles.detailDescription}>{project.description}</p>
      <ProjectOverview project={project} />
      <TechnologyChips project={project} />
      <ProjectActions project={project} />
    </motion.div>
  )
})

const ProjectDetailPanel = memo(function ProjectDetailPanel({
  project,
  reducedMotion,
}: {
  project: RepositoryProject
  reducedMotion: boolean
}) {
  const { panelRef, onPointerMove, onPointerLeave } = useSpotlight(reducedMotion)
  return (
    <div
      ref={panelRef}
      id={panelId}
      role="tabpanel"
      aria-labelledby={tabId(project.id)}
      tabIndex={0}
      className={styles.panel}
      data-accent={project.accent}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className={styles.mesh} aria-hidden="true" />
      <div className={styles.dotGrid} aria-hidden="true" />
      <div className={styles.spotlight} aria-hidden="true" />
      <span className={styles.monogram} aria-hidden="true">{project.initials}</span>
      <AnimatePresence mode="sync" initial={false}>
        <ProjectDetailContent key={project.id} project={project} reducedMotion={reducedMotion} />
      </AnimatePresence>
    </div>
  )
})

const MobileAccordionItem = memo(function MobileAccordionItem({
  project,
  expanded,
  reducedMotion,
  onExpand,
}: {
  project: RepositoryProject
  expanded: boolean
  reducedMotion: boolean
  onExpand: (id: string) => void
}) {
  return (
    <article className={styles.mobileItem} data-accent={project.accent} data-expanded={expanded}>
      <h3 className={styles.mobileHeading}>
        <button
          type="button"
          className={styles.mobileTrigger}
          aria-expanded={expanded}
          aria-controls={mobilePanelId(project.id)}
          onClick={() => onExpand(project.id)}
        >
          <span>{project.title}</span>
          <ArrowDown className={styles.mobileArrow} aria-hidden="true" size={20} />
        </button>
      </h3>
      <motion.div
        id={mobilePanelId(project.id)}
        className={styles.mobilePanel}
        initial={false}
        animate={{ height: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.25, ease: 'easeInOut' }}
        aria-hidden={!expanded}
        inert={!expanded}
      >
        <div className={styles.mobilePanelContent}>
          <ProjectMeta project={project} />
          <p className={styles.mobileDescription}>{project.description}</p>
          <TechnologyChips project={project} />
          <ProjectActions project={project} />
        </div>
      </motion.div>
    </article>
  )
})

function ProjectGroup({
  id,
  title,
  items,
  activeId,
  onActivate,
  startIndex,
}: {
  id: string
  title: string
  items: readonly RepositoryProject[]
  activeId: string
  onActivate: (id: string) => void
  startIndex: number
}) {
  return (
    <section className={styles.projectGroup} role="group" aria-labelledby={`${id}-heading`}>
      <p id={`${id}-heading`} className={styles.groupLabel}>{title}</p>
      <ul className={styles.projectList}>
        {items.map((project, index) => (
          <li key={project.id}>
            <ProjectIndexRow project={project} index={startIndex + index} active={activeId === project.id} onActivate={onActivate} />
          </li>
        ))}
      </ul>
    </section>
  )
}

function MobileAccordionGroup({
  id,
  title,
  items,
  activeId,
  reducedMotion,
  onExpand,
}: {
  id: string
  title: string
  items: readonly RepositoryProject[]
  activeId: string
  reducedMotion: boolean
  onExpand: (id: string) => void
}) {
  return (
    <section className={styles.mobileGroup} aria-labelledby={`${id}-heading`}>
      <p id={`${id}-heading`} className={styles.groupLabel}>{title}</p>
      <ul className={styles.mobileList}>
        {items.map((project) => (
          <li key={project.id}>
            <MobileAccordionItem project={project} expanded={activeId === project.id} reducedMotion={reducedMotion} onExpand={onExpand} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export function RepositoryList() {
  const [activeId, setActiveId] = useState(projects[0].id)
  const reducedMotion = usePrefersReducedMotion()
  const activeProject = projects.find((project) => project.id === activeId) ?? projects[0]
  const activateProject = useCallback((id: string) => setActiveId(id), [])

  const onIndexKeyDown = useCallback((event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    if (!(event.target instanceof HTMLElement)) return
    const currentId = event.target.dataset.projectId
    const currentIndex = projects.findIndex((project) => project.id === currentId)
    if (currentIndex < 0) return

    event.preventDefault()
    const direction = event.key === 'ArrowDown' ? 1 : -1
    const nextIndex = (currentIndex + direction + projects.length) % projects.length
    const nextProject = projects[nextIndex]
    activateProject(nextProject.id)
    document.getElementById(tabId(nextProject.id))?.focus()
  }, [activateProject])

  return (
    <div className={styles.list}>
      <div className={styles.desktopLayout}>
        <div
          className={styles.desktopTablist}
          role="tablist"
          aria-label="Portfolio projects"
          aria-orientation="vertical"
          onKeyDown={onIndexKeyDown}
        >
          <ProjectGroup id="backend-projects" title="Backend & full-stack" items={backendProjects} activeId={activeProject.id} onActivate={activateProject} startIndex={0} />
          <ProjectGroup id="design-projects" title="Frontend & design" items={designProjects} activeId={activeProject.id} onActivate={activateProject} startIndex={backendProjects.length} />
        </div>
        <div className={styles.detailColumn}>
          <ProjectDetailPanel project={activeProject} reducedMotion={reducedMotion} />
        </div>
      </div>

      <div className={styles.mobileAccordion} role="region" aria-label="Portfolio projects">
        <MobileAccordionGroup id="mobile-backend-projects" title="Backend & full-stack" items={backendProjects} activeId={activeProject.id} reducedMotion={reducedMotion} onExpand={activateProject} />
        <MobileAccordionGroup id="mobile-design-projects" title="Frontend & design" items={designProjects} activeId={activeProject.id} reducedMotion={reducedMotion} onExpand={activateProject} />
      </div>
    </div>
  )
}
