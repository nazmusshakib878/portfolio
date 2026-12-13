'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, CreditCard, Gift, MapPin, ShieldCheck } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import type { PortfolioProject } from '@/data/portfolio'
import { Card } from '@/components/ui/card'
import styles from './featured-client-project.module.css'

const highlightIcons = [ShieldCheck, CreditCard, Gift, MapPin] as const

export function FeaturedClientProject({ project }: { project: PortfolioProject }) {
  const reducedMotion = useReducedMotion()
  const details = project.clientDetails
  if (!details) return null

  // Only display technologies present on the original project record.
  const technologies = details.technologies.filter((technology) => project.technologies.includes(technology))

  return (
    <motion.div
      id="featured-client-work"
      className={styles.feature}
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: reducedMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className={styles.sectionLabel}>Featured client work</p>
      <Card className={styles.featureCard}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{details.eyebrow}</p>
          <h3 className={styles.title}>{project.title}</h3>
          <p className={styles.role}>{details.role}</p>
          <p className={styles.summary}>{details.summary}</p>
          <ul className={styles.highlights} aria-label="Project highlights">
            {details.highlights.map((highlight, index) => {
              const Icon = highlightIcons[index] ?? ShieldCheck
              return <li key={highlight}><span><Icon size={16} aria-hidden="true" /></span>{highlight}</li>
            })}
          </ul>
          <ul className={styles.technologies} aria-label={`${project.title} technologies`}>
            {technologies.map((technology) => <li key={technology}>{technology.startsWith('PHP ') ? 'PHP' : technology}</li>)}
          </ul>
          {details.testimonial && <blockquote className={styles.testimonial}>{details.testimonial}</blockquote>}
          {details.launched && <p className={styles.launched}>Launched: {details.launched}</p>}
          <div className={styles.actions}>
            {project.liveUrl && <a className={styles.primary} href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Visit the live ${project.title} store`}>Visit live store <ArrowUpRight size={16} aria-hidden="true" /></a>}
            {project.githubUrl && <a className={styles.secondary} href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub`}><SiGithub size={16} aria-hidden="true" /> GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>}
          </div>
        </div>
        <div className={styles.visual}>
          <div className={styles.glow} aria-hidden="true" />
          <div className={styles.browser}>
            <div className={styles.browserBar} aria-hidden="true"><span /><span /><span /><span className={styles.browserLabel}>PROJECT PREVIEW</span></div>
            <div className={styles.image}>
              <Image src={project.image} alt={`${project.title} project cover artwork`} fill loading="eager" fetchPriority="low" sizes="(max-width: 1023px) 90vw, 48vw" />
            </div>
            {project.liveUrl && <a className={styles.live} href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Visit the live ${project.title} store`}><span aria-hidden="true" /> LIVE <ArrowUpRight size={13} aria-hidden="true" /></a>}
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
