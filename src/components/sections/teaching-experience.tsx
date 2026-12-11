import { BookOpen, CalendarDays, Check, MapPin } from 'lucide-react'
import { Reveal } from '@/components/ui/reveal'
import { portfolioData } from '@/data/portfolio'

export function TeachingExperience() {
  return (
    <section id="teaching-experience" aria-labelledby="teaching-experience-title" className="mt-16 border-t border-white/10 pt-12 sm:mt-20 sm:pt-16">
      <Reveal>
        <div className="grid gap-5 lg:grid-cols-[.32fr_1fr] lg:items-start">
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[rgba(43,217,181,.25)] bg-[rgba(43,217,181,.08)] text-[#69e6cd]">
              <BookOpen size={18} aria-hidden="true" />
            </span>
            <p className="eyebrow">Teaching &amp; Mentoring</p>
          </div>
          <div className="min-w-0">
            <h2 id="teaching-experience-title" className="display text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-tight text-[#f2f3f7]">
              Teaching Experience
            </h2>
            <p className="muted mt-4 max-w-3xl text-sm leading-7 sm:text-base">
              Alongside my journey in software development, I have developed strong communication, mentoring and teaching skills through several years of academic tutoring and classroom teaching experience.
            </p>
          </div>
        </div>
      </Reveal>

      <ol className="relative mt-10 space-y-5 before:absolute before:bottom-8 before:left-[11px] before:top-8 before:w-px before:bg-white/10 sm:before:left-[19px]">
        {portfolioData.teachingExperience.map((item, index) => (
          <li key={`${item.organization}-${item.position}`} className="relative pl-9 sm:pl-14">
            <span aria-hidden="true" className={`absolute left-0 top-7 flex size-6 items-center justify-center rounded-full border bg-[#0c1017] font-mono text-[9px] sm:left-2 ${item.ongoing ? 'border-[#69e6cd]/50 text-[#69e6cd]' : 'border-white/20 text-[#aeb6c3]'}`}>
              {String(index + 1).padStart(2, '0')}
            </span>
            <Reveal>
              <article className={`min-w-0 rounded-[22px] border bg-[rgba(15,18,25,.72)] p-5 transition-colors duration-200 sm:p-7 ${item.ongoing ? 'border-[rgba(43,217,181,.25)] hover:border-[rgba(43,217,181,.45)]' : 'border-white/10 hover:border-white/25'}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1 basis-56">
                    <h3 className="display break-words text-xl font-semibold text-[#f2f3f7] sm:text-2xl">{item.position}</h3>
                    <p className="mt-2 break-words text-sm font-medium leading-6 text-[#d9dee7] sm:text-base">{item.organization}</p>
                    {item.organizationNote && <p className="mt-2 text-xs leading-6 text-[#aeb6c3]">{item.organizationNote}</p>}
                  </div>
                  <span className={`rounded-full border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider ${item.ongoing ? 'border-[rgba(43,217,181,.25)] bg-[rgba(43,217,181,.08)] text-[#69e6cd]' : 'border-white/10 bg-white/[.03] text-[#aeb6c3]'}`}>
                    {item.ongoing ? 'Currently Ongoing' : 'Completed'}
                  </span>
                </div>
                <dl className="mt-5 flex flex-col gap-3 border-t border-white/[.07] pt-4 text-xs leading-6 text-[#aeb6c3] sm:flex-row sm:flex-wrap sm:gap-x-6 sm:text-sm">
                  <div className="flex items-start gap-2">
                    <dt><span className="sr-only">Duration</span><CalendarDays size={15} className="mt-1 shrink-0" aria-hidden="true" /></dt>
                    <dd>{item.period}</dd>
                  </div>
                  <div className="flex items-start gap-2">
                    <dt><span className="sr-only">Location</span><MapPin size={15} className="mt-1 shrink-0" aria-hidden="true" /></dt>
                    <dd>{item.location}</dd>
                  </div>
                  {item.experience && <div className="flex gap-2"><dt>Experience:</dt><dd className="font-semibold text-[#69e6cd]">{item.experience}</dd></div>}
                </dl>
                {item.responsibilities.length > 0 && (
                  <ul className="mt-5 space-y-2.5">
                    {item.responsibilities.map((responsibility) => (
                      <li key={responsibility} className="flex items-start gap-2.5 text-sm leading-6 text-[#c4ccd6]">
                        <Check size={14} className="mt-1 shrink-0 text-[#69e6cd]" aria-hidden="true" />
                        <span className="min-w-0">{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
