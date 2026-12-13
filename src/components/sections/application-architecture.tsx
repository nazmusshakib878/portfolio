'use client'

import { Accent } from '@/components/ui/accent'
import { useState, type ComponentType } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Bot, ChevronDown, Database, Globe, Layers, ShieldCheck, Workflow } from 'lucide-react'
import { SiLaravel, SiMysql, SiNextdotjs } from 'react-icons/si'
import { SectionHeader } from '@/components/ui/section-header'
import { portfolioData } from '@/data/portfolio'
import styles from './application-architecture.module.css'

type Icon = ComponentType<{ size?: number; className?: string; 'aria-hidden'?: boolean }>
type ArchitectureNode = {
  id: string
  title: string
  summary: string
  details: string
  chips: string[]
  fullTech: string[]
  icon: Icon
  core?: boolean
}
type Principle = {
  title: string
  principle: string
  proof: string
  projectTitles: readonly string[]
  icon: Icon
}

const nodes: ArchitectureNode[] = [
  { id: 'client', title: 'Client', summary: 'People interact through a responsive browser.', details: 'Browser requests and responsive interfaces connect people to the application across mobile and desktop devices.', chips: ['Browser', 'HTTPS'], fullTech: ['Browser', 'Responsive UI', 'HTTPS'], icon: Globe },
  { id: 'frontend', title: 'Next.js & React', summary: 'Responsive interfaces bring each experience to life.', details: 'The frontend combines server and client components, dynamic routing, state management, and optimized assets.', chips: ['Next.js', 'React', 'TypeScript'], fullTech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS'], icon: SiNextdotjs },
  { id: 'api', title: 'REST API', summary: 'Validated endpoints connect the interface and backend.', details: 'Structured JSON requests and responses pass through validated endpoints with token authorization where needed.', chips: ['REST', 'Sanctum', 'JSON'], fullTech: ['REST endpoints', 'Laravel Sanctum', 'JSON', 'Validation'], icon: Workflow },
  { id: 'backend', title: 'Laravel Backend', summary: 'Business logic powers reliable application workflows.', details: 'Laravel handles business logic, MVC controllers, Eloquent services, authentication, middleware, and server-side processing.', chips: ['MVC', 'Eloquent', 'PHP'], fullTech: ['Laravel MVC', 'Eloquent ORM', 'PHP', 'Middleware', 'Service layer'], icon: SiLaravel, core: true },
  { id: 'database', title: 'MySQL', summary: 'Relational data stays organized and consistent.', details: 'Normalized relational schemas, foreign keys, transactions, and indexing support data integrity and application queries.', chips: ['MySQL', '3NF', 'Foreign keys'], fullTech: ['MySQL', 'Relational 3NF', 'Foreign keys', 'Transactions', 'Indexes'], icon: SiMysql, core: true },
  { id: 'services', title: 'AI APIs & Services', summary: 'Optional integrations extend applications with external services.', details: 'Where needed, server-side integrations connect OpenAI and Gemini APIs alongside services such as OAuth and SMTP.', chips: ['OpenAI', 'Gemini', 'OAuth'], fullTech: ['OpenAI API', 'Gemini API', 'OAuth 2.0', 'SMTP'], icon: Bot },
]

const principles: Principle[] = [
  {
    title: 'Separation of Concerns',
    principle: 'Keep interface, logic and data responsibilities distinct.',
    proof: 'Laravel MVC with reusable service logic.',
    projectTitles: ['Logistica', 'Library Management Project'],
    icon: Layers,
  },
  {
    title: 'Secure API Communication',
    principle: 'Validate requests and protect authenticated access.',
    proof: 'Sanctum tokens, Google OAuth 2.0 and role-based access.',
    projectTitles: [
      'Securex - CCTV & Security Service Management System',
      'NS ERP — Enterprise Resource Planning System',
      'AI Smart Campus System',
    ],
    icon: ShieldCheck,
  },
  {
    title: 'Database-Driven Architecture',
    principle: 'Preserve integrity with relational schemas and transactions.',
    proof: 'Normalized 3NF schemas with Eloquent relationships.',
    projectTitles: [
      'Library Management Project',
      'Securex - CCTV & Security Service Management System',
    ],
    icon: Database,
  },
  {
    title: 'Reliable Workflows',
    principle: 'Prevent bad states before they reach the user.',
    proof: 'Time-slot conflict detection, duplicate-booking prevention and PDF invoices.',
    projectTitles: ['Securex - CCTV & Security Service Management System'],
    icon: Workflow,
  },
]

function FlowConnector({ index, reducedMotion }: { index: number; reducedMotion: boolean | null }) {
  if (index === nodes.length - 1) return null
  const vertical = index === 2
  return (
    <span className={`${styles.connector} ${vertical ? styles.connectorDown : ''}`} aria-hidden="true">
      {!vertical && <motion.span className={styles.connectorDot} animate={reducedMotion ? undefined : { left: ['0%', '100%'] }} transition={{ duration: 3, repeat: Infinity, ease: 'linear', delay: index * 0.3 }} />}
    </span>
  )
}

function FlowNode({ node, index, open, onToggle, onOpen, onClose, reducedMotion }: {
  node: ArchitectureNode
  index: number
  open: boolean
  onToggle: () => void
  onOpen: () => void
  onClose: () => void
  reducedMotion: boolean | null
}) {
  const Icon = node.icon
  return (
    <motion.li
      className={`${styles.nodeItem} ${node.core ? styles.coreItem : ''}`}
      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: reducedMotion ? 0 : index * 0.07 }}
      onMouseEnter={() => { if (window.matchMedia('(min-width: 1024px) and (hover: hover)').matches) onOpen() }}
      onMouseLeave={(event) => { if (window.matchMedia('(min-width: 1024px) and (hover: hover)').matches && !event.currentTarget.contains(document.activeElement)) onClose() }}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) onClose() }}
    >
      <span className={styles.timelineDot} aria-hidden="true" />
      <div className={styles.node}>
        <button type="button" className={styles.nodeButton} aria-expanded={open} aria-controls={`architecture-details-${node.id}`} onClick={onToggle}>
          <span className={styles.icon}><Icon size={21} aria-hidden /></span>
          <span className={styles.nodeCopy}><span className={styles.nodeTitle}>{node.title}</span><span className={styles.summary}>{node.summary}</span></span>
          <ChevronDown className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`} size={18} aria-hidden="true" />
        </button>
        <ul className={styles.chips} aria-label={`${node.title} technologies`}>{node.chips.map((chip) => <li key={chip}>{chip}</li>)}</ul>
        <div id={`architecture-details-${node.id}`} className={styles.details} hidden={!open}>
          <p>{node.details}</p>
          <ul className={styles.chips} aria-label={`${node.title} full technology list`}>{node.fullTech.map((tech) => <li key={tech}>{tech}</li>)}</ul>
        </div>
      </div>
      <FlowConnector index={index} reducedMotion={reducedMotion} />
    </motion.li>
  )
}

function PrincipleProjectPill({ title }: { title: string }) {
  const project = portfolioData.projects.find(
    (item) => item.title.toLowerCase() === title.toLowerCase(),
  )

  if (!project) {
    return (
      <li className={styles.projectPill}>
        <span>{title}</span>
      </li>
    )
  }

  const projectId =
    'id' in project && typeof project.id === 'string' ? project.id : null
  const href = projectId ? `#${projectId}` : '#projects'

  return (
    <li className={styles.projectPill}>
      <a
        href={href}
        aria-label={`See ${project.title} in the projects section`}
      >
        {project.title}
      </a>
    </li>
  )
}

function PrincipleCard({
  principle,
  index,
  reducedMotion,
}: {
  principle: Principle
  index: number
  reducedMotion: boolean | null
}) {
  const Icon = principle.icon
  return (
    <motion.li
      className={styles.principle}
      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: reducedMotion ? 0 : 0.42,
        delay: reducedMotion ? 0 : index * 0.08,
      }}
    >
      <div className={styles.principleCard}>
        <div className={styles.principleContent}>
          <span className={styles.principleIcon}>
            <Icon size={19} aria-hidden={true} />
          </span>
          <h4>{principle.title}</h4>
          <p className={styles.principleText}>{principle.principle}</p>
        </div>
        <div className={styles.proofBlock}>
          <span className={styles.principleDivider} aria-hidden="true" />
          <p className={styles.seeItIn}>See it in</p>
          <ul
            className={styles.projectPills}
            aria-label={`Projects demonstrating ${principle.title}`}
          >
            {principle.projectTitles.map((title) => (
              <PrincipleProjectPill key={title} title={title} />
            ))}
          </ul>
          <p className={styles.proofText}>{principle.proof}</p>
        </div>
      </div>
    </motion.li>
  )
}

export function PrinciplesBlock({
  reducedMotion,
}: {
  reducedMotion: boolean | null
}) {
  return (
    <section className={styles.principlesBlock} aria-labelledby="principles-heading">
      <header className={styles.principlesHeading}>
        <p className={styles.principlesEyebrow}>The foundation</p>
        <h3 id="principles-heading">Engineering Principles</h3>
        <p className={styles.principlesSubtitle}>
          The rules I follow, and where you can see them in my work.
        </p>
      </header>
      <ul id="principles-list" className={styles.principles}>
        {principles.map((principle, index) => (
          <PrincipleCard
            key={principle.title}
            principle={principle}
            index={index}
            reducedMotion={reducedMotion}
          />
        ))}
      </ul>
    </section>
  )
}

export function ArchitectureSection() {
  const [openId, setOpenId] = useState<string | null>(null)
  const reducedMotion = useReducedMotion()
  return (
    <section id="architecture" className={`section section-cv ${styles.architecture}`} aria-labelledby="architecture-heading">
      <div className="shell">
        <SectionHeader id="architecture-heading" label="System architecture" title={<>Application <Accent>architecture.</Accent></>} subtitle="This is the architecture behind my E-Commerce, Library Management, and POS projects." />

        {/* The ordered list follows the flow; CSS arranges it as a desktop snake. */}
        <ol className={styles.flow} aria-label="Application architecture flow">
          {nodes.map((node, index) => <FlowNode key={node.id} node={node} index={index} open={openId === node.id} onToggle={() => setOpenId((current) => current === node.id ? null : node.id)} onOpen={() => setOpenId(node.id)} onClose={() => setOpenId((current) => current === node.id ? null : current)} reducedMotion={reducedMotion} />)}
        </ol>

        <PrinciplesBlock reducedMotion={reducedMotion} />
      </div>
    </section>
  )
}

// Keep the existing page import stable.
export { ArchitectureSection as ApplicationArchitecture }
