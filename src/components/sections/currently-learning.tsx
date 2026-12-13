'use client'

import { Accent } from '@/components/ui/accent'
import { useEffect, useRef, useState } from 'react'
import {
  Bot,
  Cloud,
  ChevronLeft,
  ChevronRight,
  Cpu,
  GitMerge,
  Layers,
  Package,
  Pause,
  Play,
  Server,
} from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { SectionHeader } from '@/components/ui/section-header'
import { Card } from '@/components/ui/card'

interface LearningArea {
  id: string
  title: string
  status: 'Deepening Knowledge' | 'Currently Exploring' | 'Building Practical Projects'
  statusColor: string
  icon: React.ComponentType<{ size?: number; className?: string }>
  description: string
  topics: string[]
  accent: {
    badge: string
    border: string
    iconColor: string
    iconBg: string
    color: string
  }
}

const learningAreas: LearningArea[] = [
  {
    id: '01',
    title: 'Advanced Laravel',
    status: 'Deepening Knowledge',
    statusColor: 'text-[#69e6cd] bg-[#69e6cd]/10 border-[rgba(43,217,181,0.3)]',
    icon: Server,
    description:
      'Mastering advanced query scopes, database transaction safety, custom service providers, and scalable MVC design patterns.',
    topics: ['Architecture Improvement', 'Advanced Eloquent ORM', 'Scalable Patterns'],
    accent: {
      badge: 'border-[rgba(240,83,64,0.25)] bg-[rgba(240,83,64,0.06)] text-[#ff9c90]',
      border: 'hover:border-[rgba(240,83,64,0.35)]',
      iconColor: 'text-[#f05340]',
      iconBg: 'border-[rgba(240,83,64,0.25)] bg-[rgba(240,83,64,0.08)]',
      color: '#f05340',
    },
  },
  {
    id: '02',
    title: 'Advanced Next.js',
    status: 'Building Practical Projects',
    statusColor: 'text-[#c4b5fd] bg-[#c4b5fd]/10 border-[rgba(168,130,255,0.3)]',
    icon: Layers,
    description:
      'Exploring React Server Components (RSC), streaming responses, server actions, and Next.js performance tuning.',
    topics: ['App Router Patterns', 'Server Components', 'Performance Optimization'],
    accent: {
      badge: 'border-white/20 bg-white/[0.04] text-white',
      border: 'hover:border-white/30',
      iconColor: 'text-white',
      iconBg: 'border-white/20 bg-white/[0.06]',
      color: '#ffffff',
    },
  },
  {
    id: '03',
    title: 'System Design',
    status: 'Deepening Knowledge',
    statusColor: 'text-[#69e6cd] bg-[#69e6cd]/10 border-[rgba(43,217,181,0.3)]',
    icon: Cpu,
    description:
      'Studying clean system architectures, caching layers, rate limiting strategies, and relational database scalability.',
    topics: ['Backend Architecture', 'Database Scalability', 'API Design Patterns'],
    accent: {
      badge: 'border-[rgba(97,218,251,0.25)] bg-[rgba(97,218,251,0.06)] text-[#7dd3fc]',
      border: 'hover:border-[rgba(97,218,251,0.35)]',
      iconColor: 'text-[#7dd3fc]',
      iconBg: 'border-[rgba(97,218,251,0.25)] bg-[rgba(97,218,251,0.08)]',
      color: '#7dd3fc',
    },
  },
  {
    id: '04',
    title: 'Docker & Containers',
    status: 'Currently Exploring',
    statusColor: 'text-[#fcd34d] bg-[#fcd34d]/10 border-[rgba(252,211,77,0.3)]',
    icon: Package,
    description:
      'Learning containerization fundamentals, multi-stage Dockerfiles, and standardized local development environments for PHP & Node.',
    topics: ['Containerization Basics', 'Development Environments', 'Compose Services'],
    accent: {
      badge: 'border-[rgba(56,189,248,0.25)] bg-[rgba(56,189,248,0.06)] text-[#38bdf8]',
      border: 'hover:border-[rgba(56,189,248,0.35)]',
      iconColor: 'text-[#38bdf8]',
      iconBg: 'border-[rgba(56,189,248,0.25)] bg-[rgba(56,189,248,0.08)]',
      color: '#38bdf8',
    },
  },
  {
    id: '05',
    title: 'AWS Cloud Fundamentals',
    status: 'Currently Exploring',
    statusColor: 'text-[#fcd34d] bg-[#fcd34d]/10 border-[rgba(252,211,77,0.3)]',
    icon: Cloud,
    description:
      'Understanding essential cloud primitives, S3 static assets, EC2 application hosting, and deployment configurations.',
    topics: ['Cloud Fundamentals', 'Storage & Compute', 'Deployment Workflows'],
    accent: {
      badge: 'border-[rgba(245,158,11,0.25)] bg-[rgba(245,158,11,0.06)] text-[#fbbf24]',
      border: 'hover:border-[rgba(245,158,11,0.35)]',
      iconColor: 'text-[#fbbf24]',
      iconBg: 'border-[rgba(245,158,11,0.25)] bg-[rgba(245,158,11,0.08)]',
      color: '#fbbf24',
    },
  },
  {
    id: '06',
    title: 'CI/CD Pipelines',
    status: 'Building Practical Projects',
    statusColor: 'text-[#c4b5fd] bg-[#c4b5fd]/10 border-[rgba(168,130,255,0.3)]',
    icon: GitMerge,
    description:
      'Setting up automated testing suites, code verification checks, and GitHub Actions workflows for continuous delivery.',
    topics: ['Automated Testing', 'Deployment Pipelines', 'GitHub Actions'],
    accent: {
      badge: 'border-[rgba(168,130,255,0.25)] bg-[rgba(168,130,255,0.06)] text-[#c4b5fd]',
      border: 'hover:border-[rgba(168,130,255,0.35)]',
      iconColor: 'text-[#c4b5fd]',
      iconBg: 'border-[rgba(168,130,255,0.25)] bg-[rgba(168,130,255,0.08)]',
      color: '#c4b5fd',
    },
  },
  {
    id: '07',
    title: 'AI Engineering',
    status: 'Building Practical Projects',
    statusColor: 'text-[#c4b5fd] bg-[#c4b5fd]/10 border-[rgba(168,130,255,0.3)]',
    icon: Bot,
    description:
      'Advancing practical LLM integration techniques, structured streaming responses, function calling, and systematic prompt refinement.',
    topics: ['LLM Application Dev', 'AI API Integration', 'Prompt Engineering'],
    accent: {
      badge: 'border-[rgba(43,217,181,0.25)] bg-[rgba(43,217,181,0.06)] text-[#69e6cd]',
      border: 'hover:border-[rgba(43,217,181,0.35)]',
      iconColor: 'text-[#2bd9b5]',
      iconBg: 'border-[rgba(43,217,181,0.25)] bg-[rgba(43,217,181,0.08)]',
      color: '#2bd9b5',
    },
  },
]

export function CurrentlyLearning() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [held, setHeld] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const visibleRef = useRef(false)
  const reduceMotion = useReducedMotion()
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(([entry]) => { visibleRef.current = entry.isIntersecting }, { threshold: .15 })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (paused || held || reduceMotion) return
    const timer = window.setInterval(() => {
      if (visibleRef.current && !document.hidden) setActiveIndex((current) => (current + 1) % learningAreas.length)
    }, 3500)
    return () => window.clearInterval(timer)
  }, [paused, held, reduceMotion])
  const area = learningAreas[activeIndex]
  const Icon = area.icon
  return (
    <section id="learning" ref={sectionRef} className="section section-cv relative overflow-hidden" aria-labelledby="learning-heading">
      <div className="shell">
        <SectionHeader id="learning-heading" label="Growth roadmap" title={<>Currently learning <Accent>in 2026.</Accent></>} subtitle="Active engineering exploration and continuous learning." />
        <div className="mt-8" onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)} onFocusCapture={() => setHeld(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setHeld(false) }}>
          <div className="flex items-center gap-2">
            <button type="button" aria-label="Scroll learning areas left" onClick={() => railRef.current?.scrollBy({ left: -240, behavior: reduceMotion ? 'instant' : 'smooth' })} className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 text-slate-200"><ChevronLeft size={18} /></button>
            <div className="min-w-0 flex-1 [mask-image:linear-gradient(to_right,transparent,black_1rem,black_calc(100%-1rem),transparent)]">
          <div ref={railRef} tabIndex={0} className="no-scrollbar flex items-center gap-2 overflow-x-auto px-4 pb-3" role="region" aria-label="Choose a learning area">
            {learningAreas.map((item, index) => { const ItemIcon = item.icon; return <button key={item.id} type="button" aria-pressed={index === activeIndex} onClick={() => setActiveIndex(index)} className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl border px-4 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-200 ${index === activeIndex ? 'border-teal-300/60 bg-teal-300/10 text-teal-200' : 'border-white/10 bg-white/[.03] text-slate-300 hover:border-teal-300/40'}`}><ItemIcon size={17} aria-hidden="true" />{item.title}</button> })}
            {!reduceMotion && <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? 'Start automatic roadmap' : 'Pause automatic roadmap'} className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 text-slate-200 focus-visible:outline-2 focus-visible:outline-teal-200">{paused ? <Play size={17} /> : <Pause size={17} />}</button>}
          </div>
            </div>
            <button type="button" aria-label="Scroll learning areas right" onClick={() => railRef.current?.scrollBy({ left: 240, behavior: reduceMotion ? 'instant' : 'smooth' })} className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 text-slate-200"><ChevronRight size={18} /></button>
          </div>
          <Card className="mt-3 p-6 sm:p-8" aria-live={paused || reduceMotion || held ? 'polite' : 'off'}>
            <div className="flex flex-wrap items-center gap-3"><span className={`grid size-11 place-items-center rounded-xl border ${area.accent.iconBg} ${area.accent.iconColor}`}><Icon size={20} aria-hidden="true" /></span><span className={`rounded-full border px-3 py-1 text-xs font-semibold ${area.statusColor}`}>{area.status}</span></div>
            <h3 className="mt-4 text-2xl font-semibold text-white">{area.title}</h3><p className="mt-2 max-w-3xl text-base leading-7 text-slate-300">{area.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2">{area.topics.map((topic) => <li key={topic} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-cyan-100">{topic}</li>)}</ul>
          </Card>
        </div>
      </div>
    </section>
  )
}
