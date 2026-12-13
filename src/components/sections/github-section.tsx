import { SectionHeader } from '@/components/ui/section-header'
import { Accent } from '@/components/ui/accent'
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  GitBranch,
  Sparkles,
} from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { Reveal } from '@/components/ui/reveal'
import { portfolioData } from '@/data/portfolio'
import { RepositoryList } from '@/components/sections/repository-list'
import { siteStats } from '@/data/siteStats'
import { Card } from '@/components/ui/card'

export function GitHubSection() {
  return (
    <section id="opensource" className="section section-cv relative overflow-hidden" aria-labelledby="opensource-heading">
      <div className="shell relative">
        {/* Section Header */}
        <Reveal>
          <SectionHeader id="opensource-heading" label="Code &amp; Research" title={<>Code &amp; <Accent>research.</Accent></>} subtitle="Open-source work and published technical reports." />
        </Reveal>

        {/* GitHub Profile Highlight Card */}
        <div className="mt-14 lg:mt-16">
          <Reveal>
            <div className="overflow-hidden rounded-[26px] border border-white/10 bg-[rgba(15,18,25,0.8)] p-6 sm:p-8 lg:p-10 backdrop-blur-xl transition duration-300 hover:border-white/20 hover:shadow-[0_24px_70px_rgba(0,0,0,0.35)]">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                {/* Left Profile Identity */}
                <div className="flex items-start gap-4 sm:gap-5">
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.05] text-white">
                    <SiGithub size={28} />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="display text-xl sm:text-2xl font-bold text-[#f2f3f7]">
                        Md. Nazmus Shakib
                      </h3>
                      <span className="font-mono text-sm text-[#aeb6c3]">
                        @nazmusshakib878
                      </span>
                    </div>
                    <p className="mt-1.5 text-[15px] sm:text-[15px] font-medium text-[#c4b8ff]">
                      Full Stack Developer &middot; Laravel Backend Specialist &amp; Modern React Frontends
                    </p>
                    <p className="muted mt-2 max-w-2xl text-[15px] sm:text-[15px] leading-relaxed">
                      Active GitHub repository portfolio featuring normalized relational schemas, secure REST API architectures, and AI integrations with full commit histories.
                    </p>
                  </div>
                </div>

                {/* Right Direct Profile Link Button */}
                <div className="shrink-0">
                  <a
                    className="button primary min-h-11 rounded-xl px-5 text-xs font-semibold"
                    href={portfolioData.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <SiGithub size={15} />
                    <span>View GitHub Profile</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              {/* 4 Verified Metric Chips */}
              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/[0.08] pt-6">
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                  <div className="flex items-center gap-2 text-[#69e6cd]">
                    <Code2 size={15} />
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Public Projects</p>
                  </div>
                  <p className="mt-1 text-[15px] font-bold text-[#f2f3f7]">4+ Major Repositories</p>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <ExternalLink size={15} />
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Live Deployments</p>
                  </div>
                  <p className="mt-1 text-[15px] font-bold text-[#f2f3f7]">Render Cloud Live</p>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                  <div className="flex items-center gap-2 text-[#c4b5fd]">
                    <Sparkles size={15} />
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Research Output</p>
                  </div>
                  <p className="mt-1 text-[15px] font-bold text-[#f2f3f7]">2 Zenodo DOIs</p>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                  <div className="flex items-center gap-2 text-[#7dd3fc]">
                    <GitBranch size={15} />
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Team Workflows</p>
                  </div>
                  <p className="mt-1 text-[15px] font-bold text-[#f2f3f7]">Branching &amp; PR Reviews</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <RepositoryList />
        <div id="publications" className="mt-12 scroll-mt-24 border-t border-white/10 pt-8">
          <h3 className="text-2xl font-semibold text-white">Research &amp; technical reports</h3>
          <p className="mt-2 text-[15px] text-slate-300">{siteStats.publications} published records available on Zenodo.</p>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {portfolioData.publications.map((publication) => <Card key={publication.doi}><h4 className="text-base font-semibold text-white">{publication.title}</h4><p className="mt-2 break-all text-[15px] text-slate-300">DOI: {publication.doi}</p><a className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-teal-200 underline-offset-4 hover:underline" href={publication.url} target="_blank" rel="noopener noreferrer">View on {publication.publisher} <ArrowUpRight size={15} /></a></Card>)}
          </div>
        </div>
      </div>
    </section>
  )
}
