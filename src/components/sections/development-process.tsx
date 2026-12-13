'use client'

import { memo, useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from 'react'
import { Check, ChevronDown, Code2, Compass, Layers, RefreshCw, Rocket, ShieldCheck } from 'lucide-react'
import { ApplicationArchitecture } from '@/components/sections/application-architecture'
import { Accent } from '@/components/ui/accent'
import { Card } from '@/components/ui/card'
import { SectionHeader } from '@/components/ui/section-header'
import styles from './development-process.module.css'

type IllustrationKey = 'understand' | 'plan' | 'develop' | 'test' | 'deploy' | 'maintain'
type Stage = {
  id: IllustrationKey
  number: string
  title: string
  subtitle: string
  description: string
  deliverable: string
  tools: readonly [string, string, string]
  illustration: IllustrationKey
}

// The stage copy and tools are the existing process data.
const stages: readonly Stage[] = [
  { id: 'understand', number: '01', title: 'Understand', subtitle: 'Discovery & Requirements', description: 'Understand user requirements, project goals, business problems, and expected outcomes before starting development.', deliverable: 'Clear Scope & Requirements', tools: ['GitHub', 'Postman', 'Git'], illustration: 'understand' },
  { id: 'plan', number: '02', title: 'Plan', subtitle: 'Architecture & Modeling', description: 'Plan application architecture, normalized database schema, API contracts, routing flow, and technical stack decisions.', deliverable: 'Database Schema & API Specs', tools: ['MySQL', 'Laravel', 'Git'], illustration: 'plan' },
  { id: 'develop', number: '03', title: 'Develop', subtitle: 'Full-Stack Implementation', description: 'Build responsive frontend interfaces, robust Laravel backend logic, REST APIs, database queries, and third-party integrations.', deliverable: 'Clean, Tested Codebase', tools: ['Laravel', 'Next.js', 'TypeScript'], illustration: 'develop' },
  { id: 'test', number: '04', title: 'Test', subtitle: 'Quality & Debugging', description: 'Perform functional testing, API endpoint verification, edge-case debugging, and enhance overall application reliability.', deliverable: 'Verified Endpoints & Stability', tools: ['Postman', 'Laravel', 'Git'], illustration: 'test' },
  { id: 'deploy', number: '05', title: 'Deploy', subtitle: 'Environment & Release', description: 'Prepare the production hosting environment, configure environment variables, build assets, and release the live application.', deliverable: 'Production Deployment', tools: ['Render', 'Vercel', 'GitHub'], illustration: 'deploy' },
  { id: 'maintain', number: '06', title: 'Maintain', subtitle: 'Monitoring & Optimization', description: 'Monitor application performance, improve features based on feedback, fix reported issues, and maintain codebase quality.', deliverable: 'Continuous Refinement', tools: ['Git', 'GitHub', 'MySQL'], illustration: 'maintain' },
]

const desktopQuery = '(min-width: 1024px)'
const subscribeDesktop = (callback: () => void) => {
  const media = window.matchMedia(desktopQuery)
  media.addEventListener('change', callback)
  return () => media.removeEventListener('change', callback)
}
const getDesktop = () => window.matchMedia(desktopQuery).matches
const getServerDesktop = () => false

const stageIcons = { understand: Compass, plan: Layers, develop: Code2, test: ShieldCheck, deploy: Rocket, maintain: RefreshCw }

// These diagrams are decorative; the stage text carries the meaning.
function UnderstandIllustration() {
  return <svg viewBox="0 0 220 180" fill="none"><rect x="37" y="22" width="146" height="136" rx="16" className={styles.svgSurface} /><path d="M66 59h13m14 0h55M66 90h13m14 0h45M66 121h13m14 0h50" className={styles.svgLine} /><path d="m64 58 4 4 8-9m-12 36 4 4 8-9m-12 36 4 4 8-9" className={`${styles.svgAccent} ${styles.checkDraw}`} /></svg>
}
function PlanIllustration() {
  return <svg viewBox="0 0 220 180" fill="none"><path d="M110 61v25M55 112V86h110v26" className={`${styles.svgAccent} ${styles.lineDraw}`} /><rect x="75" y="24" width="70" height="38" rx="10" className={styles.svgSurface} /><rect x="21" y="112" width="68" height="38" rx="10" className={styles.svgSurface} /><rect x="131" y="112" width="68" height="38" rx="10" className={styles.svgSurface} /><path d="M93 43h34M39 131h32m78 0h32" className={styles.svgLine} /></svg>
}
function DevelopIllustration() {
  return <svg viewBox="0 0 220 180" fill="none"><rect x="24" y="28" width="172" height="124" rx="16" className={styles.svgSurface} /><path d="M51 61h38m12 0h42M51 86h22m12 0h68M51 111h48m12 0h30" className={styles.svgLine} /><path d="M151 104v15" className={`${styles.svgAccent} ${styles.caret}`} /><path d="m171 54 8 7-8 7" className={styles.svgAccent} /></svg>
}
function TestIllustration() {
  return <svg viewBox="0 0 220 180" fill="none"><rect x="30" y="31" width="160" height="118" rx="16" className={styles.svgSurface} /><g className={styles.testPills}><rect x="48" y="49" width="124" height="23" rx="11.5" className={styles.svgPill} /><rect x="48" y="79" width="124" height="23" rx="11.5" className={styles.svgPill} /><rect x="48" y="109" width="124" height="23" rx="11.5" className={styles.svgPill} /><path d="m60 60 4 4 7-8m-11 34 4 4 7-8m-11 34 4 4 7-8" className={styles.svgAccent} /><path d="M85 60h54M85 90h42m-42 30h48" className={styles.svgLine} /></g></svg>
}
function DeployIllustration() {
  return <svg viewBox="0 0 220 180" fill="none"><rect x="28" y="128" width="164" height="10" rx="5" className={styles.svgPill} /><path d="M33 133h112" className={`${styles.svgAccent} ${styles.lineDraw}`} /><g className={styles.launch}><path d="M110 104V34m-20 20 20-20 20 20" className={styles.svgAccent} /><path d="M96 111h28" className={styles.svgLine} /></g><circle cx="110" cy="74" r="38" className={styles.svgOrbit} /></svg>
}
function MaintainIllustration() {
  return <svg viewBox="0 0 220 180" fill="none"><circle cx="110" cy="90" r="54" className={styles.svgOrbit} /><g className={styles.orbit}><path d="M110 36a54 54 0 0 1 50 34m0 0 2-14m-2 14-13-4" className={styles.svgAccent} /></g><path d="M54 93h23l9-17 13 34 12-27 8 10h47" className={`${styles.svgAccent} ${styles.heartbeat}`} /></svg>
}

const illustrations = { understand: UnderstandIllustration, plan: PlanIllustration, develop: DevelopIllustration, test: TestIllustration, deploy: DeployIllustration, maintain: MaintainIllustration }
const StageIllustration = memo(function StageIllustration({ kind }: { kind: IllustrationKey }) {
  const Illustration = illustrations[kind]
  return <div className={styles.illustration} aria-hidden="true"><Illustration /></div>
})

function StageContent({ stage }: { stage: Stage }) {
  return <>
    <p className={styles.description}>{stage.description}</p>
    <p className={styles.deliverable}><Check size={16} aria-hidden="true" /><span><span className={styles.deliverableLabel}>Key deliverable</span>{stage.deliverable}</span></p>
    <ul className={styles.tools} aria-label={`${stage.title} tools`}>{stage.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
  </>
}

function ProgressRail({ activeIndex }: { activeIndex: number }) {
  return <div className={styles.rail} aria-hidden="true">
    <div className={styles.railBase} /><div className={styles.railFill} style={{ width: `calc(${activeIndex * 8 + 30}% + ${activeIndex * 0.75 - 1.875}rem)` }} />
    {stages.map((stage, index) => <div key={stage.id} className={`${styles.railCell} ${index === activeIndex ? styles.railCellActive : ''}`}><span className={`${styles.railDot} ${index < activeIndex ? styles.railDone : ''} ${index === activeIndex ? styles.railCurrent : ''}`}>{index < activeIndex && <Check size={10} />}</span></div>)}
  </div>
}

type StagePanelProps = {
  stage: Stage
  active: boolean
  onActivate: () => void
  onFocus: () => void
  onPointerEnter: (pointerType: string) => void
  onPointerLeave: () => void
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void
  buttonRef: (node: HTMLButtonElement | null) => void
}
function StagePanel({ stage, active, onActivate, onFocus, onPointerEnter, onPointerLeave, onKeyDown, buttonRef }: StagePanelProps) {
  const Icon = stageIcons[stage.id]
  return <Card role="presentation" className={`${styles.panel} ${active ? styles.panelActive : ''}`} onPointerEnter={(event) => onPointerEnter(event.pointerType)} onPointerLeave={onPointerLeave}>
    <button ref={buttonRef} type="button" role="tab" id={`process-tab-${stage.id}`} aria-selected={active} aria-controls={`process-panel-${stage.id}`} tabIndex={active ? 0 : -1} onClick={onActivate} onFocus={onFocus} onKeyDown={onKeyDown} className={styles.panelTab}>
      <span className={styles.panelNumber}>{stage.number}</span><span className={styles.verticalTitle} aria-hidden="true">{stage.title}</span><Icon className={styles.panelIcon} size={20} aria-hidden="true" /><span className="sr-only">{stage.title}</span>
    </button>

  </Card>
}

function MobileAccordionItem({ stage, active, showIllustration, onActivate }: { stage: Stage; active: boolean; showIllustration: boolean; onActivate: () => void }) {
  return <li className={styles.mobileItem}>
    <span className={`${styles.mobileDot} ${active ? styles.mobileDotActive : ''}`} aria-hidden="true" />
    <Card className={`${styles.mobileCard} ${active ? styles.mobileCardActive : ''}`}>
      <h3><button type="button" id={`process-mobile-tab-${stage.id}`} aria-expanded={active} aria-controls={`process-mobile-panel-${stage.id}`} onClick={onActivate} className={styles.mobileButton}>
        <span className={styles.mobileNumber}>{stage.number}</span><span className={styles.mobileTitle}><strong>{stage.title}</strong><span>{stage.subtitle}</span></span><ChevronDown size={20} className={`${styles.mobileChevron} ${active ? styles.mobileChevronOpen : ''}`} aria-hidden="true" />
      </button></h3>
      <div id={`process-mobile-panel-${stage.id}`} role="region" aria-labelledby={`process-mobile-tab-${stage.id}`} hidden={!active} className={styles.mobileContent}>
        {active && <><StageContent stage={stage} />{showIllustration && <StageIllustration kind={stage.illustration} />}</>}
      </div>
    </Card>
  </li>
}

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const isDesktop = useSyncExternalStore(subscribeDesktop, getDesktop, getServerDesktop)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const tabListRef = useRef<HTMLDivElement>(null)

  const clearHover = () => { if (hoverTimer.current) clearTimeout(hoverTimer.current); hoverTimer.current = null }
  useEffect(() => () => { if (hoverTimer.current) clearTimeout(hoverTimer.current) }, [])

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index
    if (event.key === 'ArrowRight') next = (index + 1) % stages.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + stages.length) % stages.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = stages.length - 1
    else return
    event.preventDefault()
    clearHover()
    setActiveIndex(next)
    tabRefs.current[next]?.focus()
  }

  return <>
    <section id="process" className={`section section-cv ${styles.section}`} aria-labelledby="process-heading">
      <div className="shell">
        <SectionHeader id="process-heading" label="The engineering lifecycle" title={<>My development <Accent>process.</Accent></>} subtitle="A structured 6-stage engineering workflow from discovery to production maintenance." />
        <div className={styles.desktop}>
          <div className={styles.intro}><span>THE ENGINEERING LIFECYCLE</span><span>SELECT A STAGE TO EXPLORE</span></div>
          <ProgressRail activeIndex={activeIndex} />
          <div ref={tabListRef} className={styles.rowWrap}>
          <div role="tablist" aria-label="Development stages" aria-orientation="horizontal" className={styles.panelRow}>
            {stages.map((stage, index) => <StagePanel key={stage.id} stage={stage} active={index === activeIndex} buttonRef={(node) => { tabRefs.current[index] = node }} onActivate={() => { clearHover(); setActiveIndex(index) }} onFocus={() => { clearHover(); setActiveIndex(index) }} onKeyDown={(event) => onKeyDown(event, index)} onPointerEnter={(pointerType) => {
              if (pointerType !== 'mouse' || tabListRef.current?.querySelector(':focus-visible')) return
              clearHover(); hoverTimer.current = setTimeout(() => setActiveIndex(index), 150)
            }} onPointerLeave={clearHover} />)}
          </div>
          {stages.map((stage, index) => <div key={stage.id} id={`process-panel-${stage.id}`} role="tabpanel" aria-labelledby={`process-tab-${stage.id}`} hidden={index !== activeIndex} tabIndex={0} className={styles.panelContent} style={{ left: `calc(${index * 8}% + ${index * 0.75}rem)` }}>
            {index === activeIndex && <><span className={styles.backgroundNumber} aria-hidden="true">{stage.number}</span><div className={styles.panelCopy}>
              <p className={styles.stageSubtitle}>{stage.subtitle}</p><h3>{stage.title}</h3><StageContent stage={stage} />
            </div>{isDesktop && <StageIllustration kind={stage.illustration} />}</>}
          </div>)}
          </div>
          <button type="button" className={styles.returnButton} onClick={() => { clearHover(); setActiveIndex(0); tabRefs.current[0]?.focus() }}><span aria-hidden="true">&#8635;</span> continuous improvement <span aria-hidden="true">&rarr;</span></button>
        </div>
        <div className={styles.mobile}>
          <ol className={styles.mobileList} aria-label="Development stages">{stages.map((stage, index) => <MobileAccordionItem key={stage.id} stage={stage} active={index === activeIndex} showIllustration={!isDesktop} onActivate={() => setActiveIndex(index)} />)}</ol>
          <button type="button" className={styles.returnButton} onClick={() => { setActiveIndex(0); document.getElementById('process-mobile-tab-understand')?.focus() }}><span aria-hidden="true">&#8635;</span> continuous improvement <span aria-hidden="true">&rarr;</span></button>
        </div>
      </div>
    </section>
    <ApplicationArchitecture />
  </>
}

export { ProcessSection as DevelopmentProcess }
