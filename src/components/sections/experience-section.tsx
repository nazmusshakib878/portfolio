'use client'

import { SectionHeader } from '@/components/ui/section-header'

import { Accent } from '@/components/ui/accent'
import {
  Database,
  GitBranch,
  Server,
  Wrench,
} from 'lucide-react'
import { Reveal } from '@/components/ui/reveal'
import { portfolioData } from '@/data/portfolio'
import { InternshipCard } from '@/components/sections/internship-card'
import { TeachingExperience } from '@/components/sections/teaching-experience'

interface EngineeringStrength {
  number: string
  title: string
  description: string
  skills: string[]
  icon: React.ComponentType<{ size?: number; className?: string }>
  accent: {
    iconBg: string
    iconBorder: string
    iconColor: string
    hoverBorder: string
    badgeBg: string
  }
}

const engineeringStrengths: EngineeringStrength[] = [
  {
    number: '01',
    title: 'Backend Architecture',
    description:
      'Designing structured backend systems with Laravel MVC architecture, secure APIs, and authentication workflows.',
    skills: ['Laravel MVC', 'REST API', 'Authentication'],
    icon: Server,
    accent: {
      iconBg: 'bg-[rgba(240,83,64,0.1)]',
      iconBorder: 'border-[rgba(240,83,64,0.25)]',
      iconColor: 'text-[#ff9c90]',
      hoverBorder: 'hover:border-[rgba(240,83,64,0.4)]',
      badgeBg: 'border-[rgba(240,83,64,0.2)] bg-[rgba(240,83,64,0.05)] text-[#ffb5ac]',
    },
  },
  {
    number: '02',
    title: 'Database Engineering',
    description:
      'Building reliable relational database structures with proper schema design and efficient data handling.',
    skills: ['MySQL', 'Database Design', 'Query Optimization'],
    icon: Database,
    accent: {
      iconBg: 'bg-[rgba(43,217,181,0.1)]',
      iconBorder: 'border-[rgba(43,217,181,0.25)]',
      iconColor: 'text-[#69e6cd]',
      hoverBorder: 'hover:border-[rgba(43,217,181,0.4)]',
      badgeBg: 'border-[rgba(43,217,181,0.2)] bg-[rgba(43,217,181,0.05)] text-[#a7f3d0]',
    },
  },
  {
    number: '03',
    title: 'Problem Solving',
    description:
      'Analyzing issues, identifying root causes, and improving application reliability through systematic debugging.',
    skills: ['Debugging', 'Troubleshooting'],
    icon: Wrench,
    accent: {
      iconBg: 'bg-[rgba(168,130,255,0.1)]',
      iconBorder: 'border-[rgba(168,130,255,0.25)]',
      iconColor: 'text-[#c4b5fd]',
      hoverBorder: 'hover:border-[rgba(168,130,255,0.45)]',
      badgeBg: 'border-[rgba(168,130,255,0.2)] bg-[rgba(168,130,255,0.05)] text-[#ddd6fe]',
    },
  },
  {
    number: '04',
    title: 'Team Development',
    description:
      'Following professional development workflows through version control, collaboration, review practices, and technical documentation.',
    skills: ['Git', 'GitHub', 'Code Review', 'Documentation'],
    icon: GitBranch,
    accent: {
      iconBg: 'bg-[rgba(97,218,251,0.1)]',
      iconBorder: 'border-[rgba(97,218,251,0.25)]',
      iconColor: 'text-[#7dd3fc]',
      hoverBorder: 'hover:border-[rgba(97,218,251,0.4)]',
      badgeBg: 'border-[rgba(97,218,251,0.2)] bg-[rgba(97,218,251,0.05)] text-[#bae6fd]',
    },
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="section section-cv relative overflow-hidden" aria-labelledby="experience-heading">
      <div className="shell relative">
        {/* Section Header */}
        <Reveal>
          <SectionHeader id="experience-heading" label="Experience" title={<>Practical engineering, delivered in <Accent>team environments.</Accent></>} subtitle="Hands-on software development experience, responsibilities, and verified contributions." />
        </Reveal>

        {/* Main Experience Showcase Card */}
        <div className="mt-14 lg:mt-16">
          <InternshipCard data={portfolioData.appstickInternship} />
        </div>

        {/* 4 Upgraded Engineering Strengths Cards */}
        <Reveal className="mt-12 lg:mt-16">
          <div className="flex items-end justify-between gap-5 border-b border-white/[0.08] pb-5">
            <div>
              <p className="eyebrow">Engineering Foundations</p>
              <h3 className="display mt-1 text-2xl sm:text-3xl font-semibold text-[#f2f3f7]">
                Engineering Strengths
              </h3>
              <p className="muted mt-1 text-[15px] sm:text-[15px]">
                Core engineering principles and technical disciplines applied across production systems.
              </p>
            </div>
            <span className="display hidden text-2xl font-semibold text-white/20 sm:block">04 Strengths</span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {engineeringStrengths.map((strength) => {
              const Icon = strength.icon
              return (
                <article
                  key={strength.title}
                  className={`group flex h-full flex-col justify-between rounded-[22px] border border-white/[0.08] bg-[rgba(15,18,25,0.72)] p-5 sm:p-6 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-[rgba(17,22,30,0.88)] ${strength.accent.hoverBorder}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex size-10 shrink-0 items-center justify-center rounded-xl border ${strength.accent.iconBorder} ${strength.accent.iconBg} ${strength.accent.iconColor} transition duration-300 group-hover:scale-105`}
                        >
                          <Icon aria-hidden="true" size={18} />
                        </span>
                        <div>
                          <span className="font-mono text-sm font-bold text-slate-400">
                            {strength.number}
                          </span>
                          <h4 className="display text-base font-semibold leading-snug text-[#f2f3f7] group-hover:text-white transition">
                            {strength.title}
                          </h4>
                        </div>
                      </div>
                    </div>

                    <p className="muted mt-3.5 text-[15px] leading-relaxed">
                      {strength.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-white/[0.07] pt-3.5">
                    <ul aria-label={`${strength.title} skills`} className="flex flex-wrap gap-1.5">
                      {strength.skills.map((skill) => (
                        <li
                          key={skill}
                          className={`rounded-md border px-2 py-0.5 text-xs font-medium transition ${strength.accent.badgeBg}`}
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              )
            })}
          </div>
        </Reveal>
      </div>

      <div className="shell">
        <TeachingExperience />
      </div>

    </section>
  )
}
