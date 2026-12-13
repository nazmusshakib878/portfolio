'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, BriefcaseBusiness, CalendarDays, Check, FileCheck2, MapPin } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { Card } from '@/components/ui/card'
import { projectSlug, type InternshipCardData } from '@/data/portfolio'

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-200'

function AssignedProject({ data }: { data: InternshipCardData }) {
  return (
    <Card className="border-teal-200/15 bg-[#0d2030]/80 hover:translate-y-0">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">Assigned project</p>
      <p className="mt-2 text-base font-semibold text-white">{data.projectName}</p>
      <p className="mt-1 text-[15px] leading-6 text-slate-300">{data.projectDescription}</p>
      <Link href={`/projects/${projectSlug(data.projectName)}`} aria-label={`Read the ${data.projectName} case study`} className={`mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-teal-200 hover:text-white ${focusRing}`}>
        Read case study <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
    </Card>
  )
}

export function InternshipCard({ data }: { data: InternshipCardData }) {
  const [expanded, setExpanded] = useState(false)
  const reducedMotion = useReducedMotion()
  const caseStudyUrl = `/projects/${projectSlug(data.projectName)}`
  const actionClass = `inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors lg:min-h-11 lg:w-auto ${focusRing}`

  return (
    <motion.article
      aria-label={`${data.role} at ${data.company}`}
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: reducedMotion ? 0 : 0.45 }}
      className="experience-feature overflow-hidden rounded-[26px] border border-white/10 bg-[#101d2d]/95 shadow-[0_20px_60px_rgba(0,0,0,.2)]"
    >
      <div className="grid lg:grid-cols-[minmax(230px,3fr)_minmax(0,9fr)]">
        <aside className="border-b border-white/10 bg-[#1b304b] p-5 sm:p-7 lg:border-b-0 lg:border-r lg:p-7">
          <div className="flex items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-teal-200/25 bg-teal-200/10 text-teal-200">
              <BriefcaseBusiness size={20} aria-hidden="true" />
            </span>
            <span className="rounded-full border border-teal-200/25 bg-teal-200/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-100">Internship</span>
          </div>

          <div className="mt-5 lg:hidden">
            <h3 className="display !text-2xl !leading-tight font-semibold text-white">{data.role}</h3>
            <p className="mt-1 text-base text-slate-300">{data.company}</p>
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4 border-t border-white/10 pt-5 lg:grid-cols-1">
            <div className="flex min-w-0 items-start gap-2.5">
              <CalendarDays className="mt-0.5 shrink-0 text-teal-200" size={17} aria-hidden="true" />
              <div><dt className="text-xs font-semibold uppercase tracking-wider text-slate-300">Duration</dt><dd className="mt-1 text-[15px] leading-6 text-slate-100">{data.period}</dd></div>
            </div>
            <div className="flex min-w-0 items-start gap-2.5">
              <MapPin className="mt-0.5 shrink-0 text-teal-200" size={17} aria-hidden="true" />
              <div><dt className="text-xs font-semibold uppercase tracking-wider text-slate-300">Location</dt><dd className="mt-1 text-[15px] leading-6 text-slate-100">{data.location}</dd></div>
            </div>
            {data.certificateUrl && <div className="hidden items-start gap-2.5 lg:flex">
              <FileCheck2 className="mt-0.5 shrink-0 text-teal-200" size={17} aria-hidden="true" />
              <div><dt className="text-xs font-semibold uppercase tracking-wider text-slate-300">Certificate</dt><dd><a href={data.certificateUrl} target="_blank" rel="noopener noreferrer" aria-label={`View the ${data.company} internship certificate`} className={`mt-1 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-teal-100 hover:text-white ${focusRing}`}>View certificate <ArrowUpRight size={15} aria-hidden="true" /></a></dd></div>
            </div>}
          </dl>
          <div className="mt-4 hidden lg:block"><AssignedProject data={data} /></div>
        </aside>

        <div className="min-w-0 p-5 sm:p-7 lg:p-8">
          <div className="hidden lg:block">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-200">Role overview</p>
            <h3 className="display mt-2 !text-2xl !leading-tight font-semibold text-white">{data.role} <span className="font-normal text-slate-300">· {data.company}</span></h3>
          </div>
          <p className="max-w-3xl text-base leading-7 text-slate-300 lg:mt-4">{data.summary}</p>

          <ul id="internship-outcomes" className="mt-5 space-y-3" aria-label="Internship contributions">
            {data.outcomes.map((outcome, index) => (
              <motion.li
                key={outcome}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: reducedMotion ? 0 : 0.3, delay: reducedMotion ? 0 : index * 0.06 }}
                className={`${index >= 2 && !expanded ? 'hidden lg:flex' : 'flex'} items-start gap-3 text-base leading-6 text-slate-200`}
              >
                <Check size={18} className="mt-1 shrink-0 text-teal-200" aria-hidden="true" /><span>{outcome}</span>
              </motion.li>
            ))}
          </ul>
          {data.outcomes.length > 2 && <button type="button" aria-expanded={expanded} aria-controls="internship-outcomes" onClick={() => setExpanded((value) => !value)} className={`mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-teal-200 hover:text-white lg:hidden ${focusRing}`}>{expanded ? 'Show less' : 'Show all'}</button>}

          <div className="mt-5 flex flex-col gap-5 border-t border-white/10 pt-5 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
            <ul aria-label="Technologies used" className="flex flex-wrap gap-2">
              {data.technologies.map((tech) => <li key={tech} className="rounded-full border border-teal-200/20 bg-teal-200/[.07] px-3 py-1.5 text-xs font-semibold text-teal-100">{tech}</li>)}
            </ul>
            <div className="flex flex-col gap-2 lg:flex-row lg:flex-wrap lg:justify-end">
              <Link href={caseStudyUrl} aria-label={`Read the ${data.projectName} case study`} className={`${actionClass} bg-teal-200 !text-[#102d2d] hover:bg-teal-100`}>Case study <ArrowUpRight size={16} aria-hidden="true" /></Link>
              {data.certificateUrl && <a href={data.certificateUrl} target="_blank" rel="noopener noreferrer" aria-label={`View the ${data.company} internship certificate`} className={`${actionClass} border border-white/20 bg-white/[.04] text-slate-100 hover:border-teal-200/50 hover:bg-white/[.08]`}><FileCheck2 size={16} aria-hidden="true" /> Certificate</a>}
              {data.repositoryUrl && <a href={data.repositoryUrl} target="_blank" rel="noopener noreferrer" aria-label={`View the ${data.projectName} repository on GitHub`} className={`${actionClass} border border-white/20 bg-white/[.04] text-slate-100 hover:border-teal-200/50 hover:bg-white/[.08]`}><SiGithub size={16} aria-hidden="true" /> Repository <ArrowUpRight size={15} aria-hidden="true" /></a>}
            </div>
          </div>
          <div className="mt-5 lg:hidden"><AssignedProject data={data} /></div>
        </div>
      </div>
    </motion.article>
  )
}
