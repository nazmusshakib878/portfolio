import { SectionHeader } from '@/components/ui/section-header'
import { Accent } from '@/components/ui/accent'
import {
  Check,
  GraduationCap,
  LoaderCircle,
  Clock3,
} from 'lucide-react'
import { EditorialHero } from '@/components/sections/editorial-hero'
import { WhatIDo } from '@/components/sections/what-i-do'
import { ExperienceSection } from '@/components/sections/experience-section'
import { AchievementsSection } from '@/components/sections/achievements-section'
import { CurrentlyLearning } from '@/components/sections/currently-learning'
import { GitHubSection } from '@/components/sections/github-section'
import { DevelopmentProcess } from '@/components/sections/development-process'
import { ContactSection } from '@/components/sections/contact-section'
import { ProjectsShowcase } from '@/components/sections/projects-showcase'
import { SkillsExplorer } from '@/components/sections/skills-explorer'
import { TechnicalWritingSection } from '@/components/sections/technical-writing'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { Reveal } from '@/components/ui/reveal'
import { portfolioData } from '@/data/portfolio'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-[60] flex gap-2 border-t border-white/10 bg-[#0b1727]/95 p-2 pb-[max(.5rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden"><a href="#contact" className="button primary min-h-11 flex-1 justify-center">Contact</a><a href={portfolioData.resumeDownloadHref} download="Nazmus_Shakib_CV.pdf" className="button secondary min-h-11 flex-1 justify-center">Resume</a></nav>
      <main id="main-content">
        <EditorialHero />
        <WhatIDo />
        <ProjectsShowcase />
        <ExperienceSection />

        <section id="skills" className="section section-cv relative overflow-hidden" aria-labelledby="skills-heading">
          <div className="shell relative">
            <Reveal>
              <SectionHeader id="skills-heading" label="Core Skills" title={<>Production stack, built for reliability &amp; <Accent>scale.</Accent></>} subtitle="Production stack, daily engineering toolchain, and applied AI integrations." />
            </Reveal>
          </div>
          <SkillsExplorer />
        </section>
        <CurrentlyLearning />

        <section id="about" className="section section-cv relative overflow-hidden" aria-labelledby="about-heading">
          <div className="shell relative">
            <Reveal>
              <SectionHeader id="about-heading" label="About" title={<>Engineering the quiet parts that make products <Accent>dependable.</Accent></>} subtitle="The thinking and foundations behind my work." />
            </Reveal>

            <div className="about-composition mt-14 grid gap-5 lg:mt-16 lg:grid-cols-[1.12fr_.88fr]">
              <Reveal>
                <article className="relative h-full overflow-hidden rounded-[24px] border border-white/10 bg-[linear-gradient(145deg,rgba(17,25,30,.96),rgba(12,15,22,.92)_55%,rgba(10,25,24,.88))] p-6 backdrop-blur-md sm:p-8 lg:p-10">
                  <div aria-hidden="true" className="absolute -right-20 -top-24 size-64 rounded-full bg-[#2bd9b5]/[0.07] blur-3xl" />
                  <div className="relative">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-xl border border-[#2bd9b5]/20 bg-[#2bd9b5]/[0.08] text-[#69e6cd]">
                        <GraduationCap size={19} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="eyebrow">BSc CSE · Academic status</p>
                        <p className="mt-1 text-[15px] text-slate-400">Northern University of Business and Technology Khulna</p>
                      </div>
                    </div>

                    <h3 className="display mt-7 max-w-2xl text-2xl font-semibold leading-tight text-[#f2f3f7] sm:text-3xl">
                      Examinations complete. <span className="text-[#69e6cd]">Thesis in progress.</span>
                    </h3>
                    <p className="mt-3 max-w-2xl text-[15px] leading-6 text-[#aeb6c2]">
                      My final result will be published after I complete the thesis.
                    </p>

                    <dl className="mt-7 grid gap-2 sm:grid-cols-3">
                      {[
                        { label: 'Academic exams', value: 'Completed', icon: Check, tone: 'text-[#69e6cd]' },
                        { label: 'Final thesis', value: 'In Progress', icon: LoaderCircle, tone: 'text-[#9fd9ff]' },
                        { label: 'Final result', value: 'Awaiting publication', icon: Clock3, tone: 'text-[#c4b5fd]' },
                      ].map((item) => {
                        const StatusIcon = item.icon
                        return (
                          <div key={item.label} className="rounded-xl border border-white/[0.08] bg-black/20 px-3.5 py-3">
                            <dt className="text-xs font-semibold uppercase tracking-[.14em] text-[#858e9b]">{item.label}</dt>
                            <dd className={`mt-2 flex items-center gap-2 text-xs font-semibold ${item.tone}`}>
                              <StatusIcon size={13} aria-hidden="true" />
                              {item.value}
                            </dd>
                          </div>
                        )
                      })}
                    </dl>

                    <div className="my-7 h-px bg-gradient-to-r from-white/15 via-white/[0.06] to-transparent" />
                    <p className="eyebrow">Engineering focus</p>
                    <p className="mt-3 max-w-3xl text-base leading-7 text-[#d9dee7] sm:text-lg">
                      {portfolioData.bio}
                    </p>
                  </div>
                </article>
              </Reveal>

              <Reveal>
                <aside className="rounded-[24px] border border-[rgba(43,217,181,.2)] bg-[rgba(10,20,22,.72)] p-6 backdrop-blur-md sm:p-8 lg:p-10">
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-6">
                    <div>
                      <p className="eyebrow">Currently</p>
                      <p className="muted mt-2 text-[15px]">A quick view of where I am now.</p>
                    </div>
                    <span className="rounded-full border border-[rgba(43,217,181,.24)] bg-[rgba(43,217,181,.08)] px-3 py-1.5 text-xs font-semibold uppercase tracking-[.16em] text-[#69e6cd]">
                      In progress
                    </span>
                  </div>
                  <dl className="mt-2 grid sm:grid-cols-2 lg:grid-cols-1">
                    {portfolioData.heroStats.filter((item) => item.label === 'BSc Status').map((item, index) => (
                      <div
                        key={item.label}
                        className={`group py-5 ${index % 2 === 0 ? 'sm:border-r sm:pr-5' : 'sm:pl-5'} border-b border-white/10 last:border-b-0 lg:border-r-0 lg:px-0`}
                      >
                        <dt className="muted text-xs uppercase tracking-[.12em]">{item.label}</dt>
                        <dd className="display mt-3 text-[clamp(1.55rem,2.8vw,2.25rem)] font-semibold text-[#f4f6f8] transition-colors group-hover:text-[#69e6cd]">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </aside>
              </Reveal>
            </div>
          </div>
        </section>

        <AchievementsSection />

        <GitHubSection />

        <DevelopmentProcess />

        <TechnicalWritingSection />

        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
