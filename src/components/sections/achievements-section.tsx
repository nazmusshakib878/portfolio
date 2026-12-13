'use client'

import { Accent } from '@/components/ui/accent'
import { useEffect, useRef, useState, type ComponentType } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Award, BookOpen, ChevronDown, Code2, GraduationCap } from 'lucide-react'
import { portfolioData } from '@/data/portfolio'
import { siteStats } from '@/data/siteStats'
import { SectionHeader } from '@/components/ui/section-header'
import styles from './education-bento.module.css'

type Icon = ComponentType<{ size?: number; 'aria-hidden'?: boolean }>
type EducationCard = {
  id: 'degree' | 'training' | 'research' | 'bootcamp' | 'school'
  category: string
  title: string
  icon: Icon
  value: number
  decimals?: number
  prefix?: string
  suffix: string
  description: string
  details: string[]
  chips?: string[]
  links?: { label: string; href: string; ariaLabel: string }[]
  schoolResults?: { label: string; institution: string; grade: string }[]
}

const degree = portfolioData.education.find((item) => item.type === 'degree')
const hsc = portfolioData.education.find((item) => item.title.includes('Higher Secondary'))
const ssc = portfolioData.education.find((item) => item.title.includes('Secondary School'))
const training = portfolioData.certifications.find((item) => item.title.includes('PHP (Laravel)'))
const bootcamp = portfolioData.certifications.find((item) => item.provider.includes('Programming Hero'))

// Every metric and link is derived from the existing portfolio data.
const cards: EducationCard[] = [
  ...(degree && siteStats.cgpa ? [{
    id: 'degree' as const, category: 'Undergraduate degree', title: 'BSc in Computer Science & Engineering', icon: GraduationCap,
    value: Number.parseFloat(siteStats.cgpa), decimals: 2, suffix: ` / ${siteStats.cgpa.split('/')[1]?.trim() ?? ''}`,
    description: degree.institution,
    details: [degree.academicExaminations && `Academic examinations: ${degree.academicExaminations}.`, degree.thesis && `Thesis: ${degree.thesis}.`, degree.finalResult && `Final result: ${degree.finalResult}.`].filter((detail): detail is string => Boolean(detail)),
    chips: degree.coursework?.slice(0, 4),
  }] : []),
  ...(training ? [{
    id: 'training' as const, category: 'Professional training', title: 'Laravel Training', icon: Code2,
    value: Number.parseFloat(siteStats.training), suffix: ' Hours',
    description: 'EDGE Project, Bangladesh Computer Council & Khulna University.',
    details: [training.program, training.provider, training.duration, ...(training.topics ?? [])].filter((detail): detail is string => Boolean(detail)),
    links: [
      { label: 'View Certificate', href: training.verifyUrl, ariaLabel: 'View and verify the Laravel training certificate' },
      ...(training.certificateUrl ? [{ label: 'Certificate image', href: training.certificateUrl, ariaLabel: 'View the Laravel training certificate image' }] : []),
    ],
  }] : []),
  ...(bootcamp?.duration ? [{
    id: 'bootcamp' as const, category: 'Web development', title: '21 Days of Code', icon: Award,
    value: Number.parseInt(bootcamp.duration, 10), suffix: '',
    description: `${bootcamp.provider} web development bootcamp.`,
    details: [bootcamp.program, ...(bootcamp.topics ?? [])].filter((detail): detail is string => Boolean(detail)),
    links: [{ label: 'View Certificate', href: bootcamp.verifyUrl, ariaLabel: 'View the Programming Hero bootcamp certificate' }],
  }] : []),
  ...(hsc?.cgpa && ssc?.cgpa ? [{
    id: 'school' as const, category: 'School results', title: 'SSC & HSC', icon: BookOpen,
    value: Number.parseFloat(ssc.cgpa), decimals: 2, prefix: 'GPA ', suffix: ` / ${ssc.cgpa.split('/')[1]?.trim() ?? ''}`,
    description: 'Science group results in both secondary examinations.',
    details: [`SSC: ${ssc.year} · ${ssc.location}.`, `HSC: ${hsc.year} · ${hsc.location}.`],
    schoolResults: [{ label: 'SSC', institution: ssc.institution, grade: ssc.cgpa }, { label: 'HSC', institution: hsc.institution, grade: hsc.cgpa }],
  }] : []),
]

function CountUp({ value, decimals = 0, pad = false }: { value: number; decimals?: number; pad?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const visible = useInView(ref, { once: true, amount: 0.5 })
  const reducedMotion = useReducedMotion()
  const [current, setCurrent] = useState(value)
  useEffect(() => {
    if (!visible || reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - start) / 1000, 1)
      setCurrent(value * (1 - (1 - progress) ** 3))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [visible, reducedMotion, value])
  const formatted = (reducedMotion ? value : current).toFixed(decimals)
  return <span ref={ref} aria-hidden="true">{pad ? formatted.padStart(2, '0') : formatted}</span>
}

function BentoCard({ card, expanded, onToggle }: { card: EducationCard; expanded: boolean; onToggle: () => void }) {
  const Icon = card.icon
  return (
    <div className={styles.card} onClick={(event) => { if (!(event.target as HTMLElement).closest('a, button')) onToggle() }}>
      <div className={styles.cardHeader}><span className={styles.icon}><Icon size={20} aria-hidden /></span><p>{card.category}</p></div>
      <h3>{card.title}</h3>
      <p className={styles.metric} aria-label={`${card.prefix ?? ''}${card.value.toFixed(card.decimals ?? 0)}${card.suffix}`}><span aria-hidden="true">{card.prefix}</span><CountUp value={card.value} decimals={card.decimals} pad={card.id === 'research'} /><span aria-hidden="true">{card.suffix}</span></p>
      {card.id === 'degree' && <p className={styles.metricCaption}>Current reported CGPA</p>}
      <p className={styles.description}>{card.description}</p>
      {card.schoolResults && <ul className={styles.schoolResults}>{card.schoolResults.map((result) => <li key={result.label}><strong>{result.label}</strong><span>{result.institution}</span><span className={styles.schoolGrade}>GPA {result.grade}</span></li>)}</ul>}
      {card.chips && <ul className={styles.chips} aria-label="Selected coursework">{card.chips.map((chip) => <li key={chip}>{chip}</li>)}</ul>}
      {card.links && <div className={styles.links}>{card.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.ariaLabel}>{link.label}<ArrowUpRight size={15} aria-hidden="true" /></a>)}</div>}
      <button type="button" className={styles.expand} aria-expanded={expanded} aria-controls={`education-details-${card.id}`} onClick={onToggle}><span>{expanded ? 'Less detail' : 'More detail'}</span><ChevronDown size={17} aria-hidden="true" className={expanded ? styles.chevronOpen : ''} /></button>
      <div className={styles.details} id={`education-details-${card.id}`} hidden={!expanded}><ul>{card.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></div>
    </div>
  )
}

function TimelineItem({ card, index, expanded, onToggle, reducedMotion }: { card: EducationCard; index: number; expanded: boolean; onToggle: () => void; reducedMotion: boolean | null }) {
  return <motion.li className={`${styles.item} ${styles[card.id]}`} initial={reducedMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.4, delay: reducedMotion ? 0 : index * 0.07 }}><span className={styles.timelineDot} aria-hidden="true" /><BentoCard card={card} expanded={expanded} onToggle={onToggle} /></motion.li>
}

export function EducationSection() {
  const [expandedId, setExpandedId] = useState<EducationCard['id'] | null>(null)
  const reducedMotion = useReducedMotion()
  return (
    <section id="education" className={`section section-cv ${styles.section}`} aria-labelledby="milestones-heading">
      <span id="achievements" className="scroll-mt-24" />
      <div className="shell">
        <SectionHeader id="milestones-heading" label="Education & milestones" title={<>Academic excellence &amp; <Accent>technical milestones.</Accent></>} subtitle="Education and professional training at a glance." />
        <ol className={styles.grid} aria-label="Academic and technical milestones">{cards.map((card, index) => <TimelineItem key={card.id} card={card} index={index} expanded={expandedId === card.id} onToggle={() => setExpandedId((current) => current === card.id ? null : card.id)} reducedMotion={reducedMotion} />)}</ol>
      </div>
    </section>
  )
}

// Preserve the existing page integration.
export { EducationSection as AchievementsSection }
