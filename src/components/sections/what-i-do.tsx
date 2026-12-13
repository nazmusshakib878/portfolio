import { SectionHeader } from '@/components/ui/section-header'
import { Accent } from '@/components/ui/accent'
import { ArrowUpRight, Bot, Database, Layout, LayoutDashboard } from 'lucide-react'
import { Reveal } from '@/components/ui/reveal'

const services = [
  {
    number: '01',
    title: 'Backend Development',
    description: 'Building reliable backend systems, relational schemas, and secure APIs with Laravel.',
    icon: Database,
    skills: ['Laravel', 'PHP', 'MySQL', 'REST API', 'Authentication'],
    accent: {
      iconBg: 'bg-[rgba(240,83,64,0.08)]',
      iconBorder: 'border-[rgba(240,83,64,0.22)]',
      iconText: 'text-[#ff9c90]',
      hoverBorder: 'hover:border-[rgba(240,83,64,0.38)]',
      badgeBorder: 'border-[rgba(240,83,64,0.18)] bg-[rgba(240,83,64,0.04)] text-[#ffb5ac]',
    },
  },
  {
    number: '02',
    title: 'Frontend Development',
    description: 'Creating modern, responsive, and type-safe interfaces with the React ecosystem.',
    icon: Layout,
    skills: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    accent: {
      iconBg: 'bg-[rgba(97,218,251,0.08)]',
      iconBorder: 'border-[rgba(97,218,251,0.22)]',
      iconText: 'text-[#7dd3fc]',
      hoverBorder: 'hover:border-[rgba(97,218,251,0.38)]',
      badgeBorder: 'border-[rgba(97,218,251,0.18)] bg-[rgba(97,218,251,0.04)] text-[#bae6fd]',
    },
  },
  {
    number: '03',
    title: 'AI Integration',
    description: 'Integrating practical OpenAI and Gemini AI capabilities and automations into web apps.',
    icon: Bot,
    skills: ['OpenAI API', 'Gemini API', 'AI Applications', 'Automation'],
    accent: {
      iconBg: 'bg-[rgba(168,130,255,0.08)]',
      iconBorder: 'border-[rgba(168,130,255,0.22)]',
      iconText: 'text-[#c4b5fd]',
      hoverBorder: 'hover:border-[rgba(168,130,255,0.38)]',
      badgeBorder: 'border-[rgba(168,130,255,0.18)] bg-[rgba(168,130,255,0.04)] text-[#ddd6fe]',
    },
  },
  {
    number: '04',
    title: 'Business Applications',
    description: 'Developing real-world management systems, booking workflows, and administrative dashboards.',
    icon: LayoutDashboard,
    skills: ['Management Systems', 'Booking Systems', 'Dashboards', 'Admin Panels'],
    accent: {
      iconBg: 'bg-[rgba(43,217,181,0.08)]',
      iconBorder: 'border-[rgba(43,217,181,0.22)]',
      iconText: 'text-[#69e6cd]',
      hoverBorder: 'hover:border-[rgba(43,217,181,0.38)]',
      badgeBorder: 'border-[rgba(43,217,181,0.18)] bg-[rgba(43,217,181,0.04)] text-[#a7f3d0]',
    },
  },
]

export function WhatIDo() {
  return (
    <section id="what-i-do" className="section relative overflow-hidden" aria-labelledby="what-i-do-heading">
      <div className="shell relative">
        <Reveal>
          <SectionHeader id="what-i-do-heading" label="What I Do" title={<>Engineering solutions from <Accent>architecture to interface.</Accent></>} subtitle="Core solutions and technical capabilities I deliver for modern web products." />
        </Reveal>

        <div className="service-grid mt-12 lg:mt-16">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Reveal key={service.number}>
                <article className="service-card">
                  <div className="service-card__top"><span className="service-card__icon"><Icon aria-hidden="true" size={21} /></span><span className="service-card__number">{service.number} / 04</span></div>
                  <div className="service-card__body"><h3 className="display">{service.title}</h3><p>{service.description}</p></div>
                  <div className="service-card__bottom"><ul aria-label={`${service.title} technologies`}>{service.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul><a href="#projects" aria-label="Explore projects"><ArrowUpRight size={17} /></a></div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
