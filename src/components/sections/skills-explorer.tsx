'use client'

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from 'react'
import { createPortal } from 'react-dom'
import { motion, useReducedMotion } from 'motion/react'
import { Card } from '@/components/ui/card'
import { portfolioData, type PortfolioProject } from '@/data/portfolio'
import { skills, type Skill, type SkillGroup } from '@/data/skills'

type SkillProject = Pick<PortfolioProject, 'title' | 'technologies'> & {
  id?: string
}

function normalizeTechnology(value: string) {
  return value.trim().toLowerCase()
}

const desktopQuery = '(min-width: 64rem)'

function subscribeToDesktop(callback: () => void) {
  const query = window.matchMedia(desktopQuery)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}

function getDesktopSnapshot() {
  return window.matchMedia(desktopQuery).matches
}

function subscribeToPortalRoot() {
  return () => {}
}

function getPortalRootSnapshot() {
  return document.body
}

export function useSkillUsage(
  projects: readonly SkillProject[],
  skillList: readonly Skill[],
) {
  return useMemo(
    () =>
      new Map(
        skillList.map((skill) => {
          const names = new Set(
            [skill.name, ...(skill.aliases ?? [])].map(normalizeTechnology),
          )
          const matchingProjects = projects.filter((project) =>
            project.technologies.some((technology) =>
              names.has(normalizeTechnology(technology)),
            ),
          )

          return [skill.name, matchingProjects] as const
        })),
    [projects, skillList],
  )
}

function usageId(skillName: string) {
  return `skill-usage-${skillName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
}

function ProjectUsageList({ projects }: { projects: readonly SkillProject[] }) {
  const visibleProjects = projects.slice(0, 4)
  const remainingCount = projects.length - visibleProjects.length

  return (
    <>
      <p className="text-xs font-semibold uppercase tracking-widest text-teal-200">
        Used in
      </p>
      <ul className="mt-2 space-y-1.5">
        {visibleProjects.map((project) => (
          <li key={project.title} className="text-sm text-slate-200">
            {project.id ? (
              <a
                href={`#${project.id.replace(/^#/, '')}`}
                className="rounded-sm underline decoration-teal-200/50 underline-offset-4 hover:text-teal-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-200"
              >
                {project.title}
              </a>
            ) : (
              project.title
            )}
          </li>
        ))}
      </ul>
      {remainingCount > 0 && (
        <p className="mt-2 text-xs text-slate-400">+{remainingCount} more</p>
      )}
    </>
  )
}

export function UsedInPopover({
  id,
  anchor,
  projects,
  portalRoot,
  onPointerEnter,
  onPointerLeave,
}: {
  id: string
  anchor: HTMLButtonElement
  projects: readonly SkillProject[]
  portalRoot: HTMLElement
  onPointerEnter: () => void
  onPointerLeave: () => void
}) {
  const popoverRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState<{ top: number; left: number } | null>(
    null,
  )

  useLayoutEffect(() => {
    const popover = popoverRef.current
    if (!popover) return

    const updatePosition = () => {
      const anchorRect = anchor.getBoundingClientRect()
      const popoverRect = popover.getBoundingClientRect()
      const margin = 12
      const gap = 8
      const below = window.innerHeight - anchorRect.bottom - gap - margin
      const above = anchorRect.top - gap - margin
      const placeBelow = below >= popoverRect.height || below >= above
      const maxLeft = Math.max(
        margin,
        window.innerWidth - popoverRect.width - margin,
      )
      const left = Math.max(margin, Math.min(anchorRect.left, maxLeft))
      const top = placeBelow
        ? Math.min(
            anchorRect.bottom + gap,
            window.innerHeight - popoverRect.height - margin,
          )
        : Math.max(margin, anchorRect.top - gap - popoverRect.height)

      setPosition({ top, left })
    }

    updatePosition()
    window.addEventListener('resize', updatePosition)
    window.addEventListener('scroll', updatePosition, true)
    return () => {
      window.removeEventListener('resize', updatePosition)
      window.removeEventListener('scroll', updatePosition, true)
    }
  }, [anchor])

  return createPortal(
    <div
      id={id}
      ref={popoverRef}
      role="tooltip"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      style={{
        position: 'fixed',
        top: position?.top ?? 0,
        left: position?.left ?? 0,
        visibility: position ? 'visible' : 'hidden',
      }}
      className="z-[100] max-h-[calc(100vh-1.5rem)] w-[min(20rem,calc(100vw-1.5rem))] overflow-y-auto rounded-2xl border border-white/10 bg-[#0b1727]/95 p-4 shadow-[0_16px_48px_rgba(0,0,0,.4),0_0_32px_rgba(43,217,181,.1)] backdrop-blur-xl"
    >
      <ProjectUsageList projects={projects} />
    </div>,
    portalRoot,
  )
}

function SkillChip({
  skill,
  size,
  active,
  desktop,
  hasUsage,
  descriptionId,
  onActivate,
  onToggle,
  onDismiss,
  onScheduleDismiss,
}: {
  skill: Skill
  size: 'core' | 'compact'
  active: boolean
  desktop: boolean
  hasUsage: boolean
  descriptionId: string
  onActivate: (name: string, button: HTMLButtonElement) => void
  onToggle: (name: string, button: HTMLButtonElement) => void
  onDismiss: () => void
  onScheduleDismiss: () => void
}) {
  const Icon = skill.icon
  const iconStyle: CSSProperties & { '--skill-icon-hover': string } = {
    '--skill-icon-hover': skill.hoverColor,
  }
  const sizeClasses =
    size === 'core'
      ? 'gap-3 px-4 py-3 text-base'
      : 'gap-2.5 px-3 py-2 text-sm'

  return (
    <button
      type="button"
      data-skill-chip
      aria-describedby={active && hasUsage ? descriptionId : undefined}
      aria-expanded={hasUsage ? active : undefined}
      onPointerEnter={(event) => {
        if (desktop && event.pointerType !== 'touch' && hasUsage) {
          onActivate(skill.name, event.currentTarget)
        }
      }}
      onPointerLeave={() => {
        if (desktop && hasUsage) onScheduleDismiss()
      }}
      onFocus={(event) => {
        if (desktop && hasUsage) onActivate(skill.name, event.currentTarget)
      }}
      onBlur={(event) => {
        const nextTarget = event.relatedTarget
        if (
          nextTarget instanceof HTMLElement &&
          nextTarget.closest('[data-skill-chip]')
        ) {
          return
        }
        if (desktop && hasUsage) onScheduleDismiss()
      }}
      onClick={(event) => {
        if (!hasUsage) return
        if (desktop) onActivate(skill.name, event.currentTarget)
        else onToggle(skill.name, event.currentTarget)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && active) {
          event.preventDefault()
          onDismiss()
        }
      }}
      style={iconStyle}
      className={`group inline-flex min-h-11 items-center rounded-xl border border-white/10 bg-white/[0.035] font-medium text-white transition duration-200 motion-reduce:transform-none motion-reduce:transition-none lg:hover:-translate-y-0.5 lg:hover:border-teal-200/50 lg:hover:bg-teal-200/[0.06] lg:hover:shadow-[0_8px_24px_rgba(43,217,181,.1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-200 ${sizeClasses}`}
    >
      <Icon
        size={size === 'core' ? 24 : 18}
        aria-hidden={true}
        className="shrink-0 text-[#69e6cd] transition-colors lg:group-hover:text-[var(--skill-icon-hover)]"
      />
      <span>{skill.name}</span>
    </button>
  )
}

const coreGroups: {
  name: Extract<SkillGroup, 'Backend' | 'Frontend'>
  subtitle: string
}[] = [
  { name: 'Backend', subtitle: 'Server-side languages, data, and APIs.' },
  { name: 'Frontend', subtitle: 'Frameworks and tools for web interfaces.' },
]

export function SkillsSection() {
  const projectUsage = useSkillUsage(portfolioData.projects, skills)
  const [activeSkill, setActiveSkill] = useState<string | null>(null)
  const [activeAnchor, setActiveAnchor] = useState<HTMLButtonElement | null>(null)
  const desktop = useSyncExternalStore(
    subscribeToDesktop,
    getDesktopSnapshot,
    () => false,
  )
  const portalRoot = useSyncExternalStore(
    subscribeToPortalRoot,
    getPortalRootSnapshot,
    () => null,
  )
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const reducedMotion = useReducedMotion()

  const clearDismissTimer = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = null
  }, [])

  const dismissUsage = useCallback(() => {
    clearDismissTimer()
    setActiveSkill(null)
    setActiveAnchor(null)
  }, [clearDismissTimer])

  const activateSkill = useCallback(
    (name: string, button: HTMLButtonElement) => {
      if (!projectUsage.get(name)?.length) return
      clearDismissTimer()
      setActiveSkill(name)
      setActiveAnchor(button)
    },
    [clearDismissTimer, projectUsage],
  )

  const toggleSkill = useCallback(
    (name: string, button: HTMLButtonElement) => {
      if (activeSkill === name) dismissUsage()
      else activateSkill(name, button)
    },
    [activeSkill, activateSkill, dismissUsage],
  )

  const scheduleDismiss = useCallback(() => {
    clearDismissTimer()
    closeTimer.current = setTimeout(() => {
      if (document.activeElement !== activeAnchor) dismissUsage()
    }, 180)
  }, [activeAnchor, clearDismissTimer, dismissUsage])

  useEffect(() => {
    if (!activeSkill) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dismissUsage()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeSkill, dismissUsage])

  const renderSkill = (skill: Skill, size: 'core' | 'compact') => {
    const usage = projectUsage.get(skill.name) ?? []
    const active = activeSkill === skill.name
    return (
      <SkillChip
        key={skill.name}
        skill={skill}
        size={size}
        active={active}
        desktop={desktop}
        hasUsage={usage.length > 0}
        descriptionId={usageId(skill.name)}
        onActivate={activateSkill}
        onToggle={toggleSkill}
        onDismiss={dismissUsage}
        onScheduleDismiss={scheduleDismiss}
      />
    )
  }

  const renderInlineUsage = (group: SkillGroup) => {
    const selected = skills.find((skill) => skill.name === activeSkill)
    if (!selected || selected.group !== group || desktop) return null
    const usage = projectUsage.get(selected.name) ?? []
    if (!usage.length) return null

    return (
      <div
        id={usageId(selected.name)}
        aria-live="polite"
        className="mt-4 rounded-xl border border-teal-200/15 bg-teal-200/[0.045] p-4 lg:hidden"
      >
        <ProjectUsageList projects={usage} />
      </div>
    )
  }

  const activeSkillData = skills.find((skill) => skill.name === activeSkill)
  const activeUsage = activeSkillData
    ? projectUsage.get(activeSkillData.name) ?? []
    : []
  const activeDescriptionId = activeSkillData
    ? usageId(activeSkillData.name)
    : ''

  return (
    <div className="shell mt-12 space-y-5 lg:mt-16">
      <div className="grid gap-5 lg:grid-cols-2">
        {coreGroups.map((group, index) => {
          const groupSkills = skills.filter((skill) => skill.group === group.name)
          const note = groupSkills.find((skill) => skill.note)?.note

          return (
            <motion.div
              key={group.name}
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: reducedMotion ? 0 : 0.45,
                delay: reducedMotion ? 0 : index * 0.1,
              }}
            >
              <Card className="relative h-full overflow-hidden border-white/10 bg-[linear-gradient(145deg,rgba(15,27,34,.88),rgba(8,15,25,.92))] p-5 sm:p-7">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-7 top-0 h-px bg-gradient-to-r from-teal-200/70 via-cyan-300/35 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-24 size-56 rounded-full bg-teal-300/[0.055] blur-3xl"
                />
                <div className="relative">
                  <p className="text-xs font-semibold uppercase tracking-widest text-teal-200">
                    Core stack
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">
                    {group.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">{group.subtitle}</p>
                  {note && (
                    <p className="mt-2 text-xs text-slate-400">{note}</p>
                  )}
                  <div className="mt-5 flex flex-wrap gap-3">
                    {groupSkills.map((skill) => renderSkill(skill, 'core'))}
                  </div>
                  {renderInlineUsage(group.name)}
                </div>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{
          duration: reducedMotion ? 0 : 0.45,
          delay: reducedMotion ? 0 : coreGroups.length * 0.1,
        }}
      >
        <Card className="relative overflow-hidden border-white/10 bg-[linear-gradient(145deg,rgba(15,27,34,.8),rgba(8,15,25,.9))] p-5 sm:p-6">
          <span
            aria-hidden="true"
            className="absolute inset-x-7 top-0 h-px bg-gradient-to-r from-teal-200/45 via-cyan-300/20 to-transparent"
          />
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-200">
              Also work with
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {skills
                .filter((skill) => skill.group === 'Also work with')
                .map((skill) => renderSkill(skill, 'compact'))}
            </div>
            {renderInlineUsage('Also work with')}
          </div>
        </Card>
      </motion.div>

      {desktop &&
        activeSkillData &&
        activeUsage.length > 0 &&
        activeAnchor &&
        portalRoot && (
          <UsedInPopover
            id={activeDescriptionId}
            anchor={activeAnchor}
            projects={activeUsage}
            portalRoot={portalRoot}
            onPointerEnter={clearDismissTimer}
            onPointerLeave={scheduleDismiss}
          />
        )}
    </div>
  )
}

export const SkillsExplorer = SkillsSection
