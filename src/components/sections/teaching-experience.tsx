import { Accent } from '@/components/ui/accent'
import { SectionHeader } from '@/components/ui/section-header'
import { portfolioData } from '@/data/portfolio'

export function TeachingExperience() {
  return (
    <section id="teaching-experience" aria-labelledby="teaching-experience-title" className="mt-8 rounded-2xl border border-white/10 bg-white/[.03] p-5 sm:p-7">
      <SectionHeader id="teaching-experience-title" label="Experience" title={<>Teaching <Accent>&amp; mentoring</Accent></>} subtitle="Classroom teaching and academic tutoring alongside software development." />
      <ol className="mt-5 space-y-3 border-l border-teal-200/30 pl-5">
        {portfolioData.teachingExperience.map((item) => <li key={`${item.organization}-${item.position}`} className="relative before:absolute before:-left-[25px] before:top-2 before:size-2 before:rounded-full before:bg-teal-200"><h3 className="font-semibold text-white">{item.position}</h3><p className="text-[15px] leading-6 text-slate-300">{item.organization} · {item.period}</p><details className="mt-1 text-sm text-slate-300"><summary className="flex min-h-11 cursor-pointer items-center text-teal-200 focus-visible:outline-2 focus-visible:outline-teal-200">Role details</summary><p>{item.location}{item.organizationNote ? ` · ${item.organizationNote}` : ''}{item.experience ? ` · ${item.experience}` : ''}</p><ul className="mt-2 list-disc space-y-1 pl-5">{item.responsibilities.map((entry) => <li key={entry}>{entry}</li>)}</ul></details></li>)}
      </ol>
    </section>
  )
}
