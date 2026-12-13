'use client'

import { useSyncExternalStore, type PointerEvent } from 'react'
import { ArrowUpRight, BookOpen, Briefcase, Download, GraduationCap, Layers, MapPin } from 'lucide-react'
import { FaGithub, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { portfolioData } from '@/data/portfolio'
import { siteStats } from '@/data/siteStats'
import { useDebugFlags } from '@/lib/debug-flags'
import { CopyEmailButton } from '@/components/ui/copy-email-button'
import { HeroVisual } from './hero-visual'
import styles from './editorial-hero.module.css'

const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

function subscribeToReducedMotion(callback: () => void) {
  const query = window.matchMedia(reducedMotionQuery)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}

function getReducedMotionSnapshot() {
  return window.matchMedia(reducedMotionQuery).matches
}

export function EditorialHero() {
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  )
  const { isLite, isTouch } = useDebugFlags()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const springX = useSpring(pointerX, { stiffness: 90, damping: 20 })
  const springY = useSpring(pointerY, { stiffness: 90, damping: 20 })
  const rotateY = useTransform(springX, [-1, 1], [-4, 4])
  const rotateX = useTransform(springY, [-1, 1], [4, -4])
  const trainingHours = Number.parseInt(siteStats.training, 10)
  const appstickExperience = portfolioData.experience.find(
    (item) => item.company === 'Appstick Tech Firm',
  )

  const handlePortraitPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (
      reducedMotion ||
      isTouch ||
      isLite ||
      event.pointerType !== 'mouse' ||
      !window.matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)').matches
    ) {
      return
    }

    const bounds = event.currentTarget.getBoundingClientRect()
    if (!bounds.width || !bounds.height) return

    const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
    const y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1
    pointerX.set(Math.max(-1, Math.min(1, x)))
    pointerY.set(Math.max(-1, Math.min(1, y)))
  }

  const resetPortraitTilt = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <section id="hero" className="new-hero" aria-labelledby="hero-heading">
      <div className="shell new-hero__grid">
        <div className="new-hero__content">
          <p className="new-hero__availability">
            <span />
            Available for Full-Time &amp; Freelance Roles
          </p>
          <h1 id="hero-heading" className="display new-hero__name">
            Md. Nazmus
            <br />
            <span>
              Shakib<span className="new-hero__dot">.</span>
            </span>
          </h1>
          <div className="new-hero__role">
            <span />
            <p>
              <span className="new-hero__role-stack">Laravel &amp; Next.js</span>
              <br />
              <strong>Full Stack Developer</strong>
            </p>
          </div>
          <p className="new-hero__description">{portfolioData.heroDescription}</p>

          <div className="new-hero__actions">
            <a className="new-button new-button--primary" href="#projects">
              Explore my work <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a
              className="new-button new-button--secondary"
              href={portfolioData.resumeDownloadHref}
              download="Nazmus_Shakib_CV.pdf"
            >
              Resume <Download size={16} aria-hidden="true" />
            </a>
          </div>

          <ul className={styles.trustRow} aria-label="Portfolio facts">
            {siteStats.projects > 0 && (
              <li className={styles.trustItem}>
                <Layers size={15} aria-hidden="true" />
                <span>{siteStats.projects} projects</span>
              </li>
            )}
            {siteStats.liveClientProjects > 0 && (
              <li className={styles.trustItem}>
                <Briefcase size={15} aria-hidden="true" />
                <span>
                  {siteStats.liveClientProjects} live client{' '}
                  {siteStats.liveClientProjects === 1 ? 'project' : 'projects'}
                </span>
              </li>
            )}
            {Number.isFinite(trainingHours) && trainingHours > 0 && (
              <li className={styles.trustItem}>
                <GraduationCap size={15} aria-hidden="true" />
                <span>{trainingHours}h Laravel training (EDGE)</span>
              </li>
            )}
            {siteStats.publications > 0 && (
              <li className={styles.trustItem}>
                <BookOpen size={15} aria-hidden="true" />
                <span>
                  {siteStats.publications} Zenodo{' '}
                  {siteStats.publications === 1 ? 'paper' : 'papers'}
                </span>
              </li>
            )}
          </ul>

          <nav className="new-hero__socials" aria-label="Social links">
            <CopyEmailButton variant="badge" />
            {portfolioData.githubUrl && (
              <a
                href={portfolioData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
              >
                <FaGithub size={15} aria-hidden="true" />
                GitHub
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
            {portfolioData.linkedinUrl && (
              <a
                href={portfolioData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
              >
                <FaLinkedinIn size={15} aria-hidden="true" />
                LinkedIn
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
            {portfolioData.showX && portfolioData.xUrl && (
              <a
                href={portfolioData.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X profile"
              >
                <FaXTwitter size={15} aria-hidden="true" />
                X
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
          </nav>
        </div>

        <div className="new-hero__visual">
          <motion.div
            className="new-hero__portrait-card"
            style={{ rotateX, rotateY, transformPerspective: 1100 }}
            onPointerMove={handlePortraitPointerMove}
            onPointerLeave={resetPortraitTilt}
          >
            <div className="new-hero__card-head">
              <span>
                <i /> PORTFOLIO / {portfolioData.primaryRole.toUpperCase()}
              </span>
            </div>
            <div className="new-hero__portrait">
              <HeroVisual />
            </div>
            <div className="new-hero__card-caption">
              {appstickExperience && (
                <div>
                  <span>ROLE:</span>
                  <strong>
                    {appstickExperience.role}, {appstickExperience.company}
                  </strong>
                </div>
              )}
              <div>
                <span>BASED IN:</span>
                <strong>
                  <MapPin size={13} aria-hidden="true" />
                  {portfolioData.location}
                </strong>
              </div>
            </div>
          </motion.div>
          <a
            className="new-hero__float"
            href="#projects"
            aria-label="Explore projects related to engineering focus"
          >
            <span>ENGINEERING FOCUS</span>
            <strong>
              Backend systems
              <br />
              &amp; full stack
            </strong>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
