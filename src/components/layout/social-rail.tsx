import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn, FaWhatsapp, FaXTwitter } from 'react-icons/fa6'
import type { IconType } from 'react-icons'
import { portfolioData } from '@/data/portfolio'
import { Mail } from 'lucide-react'

const icons: Record<string, IconType> = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  facebook: FaFacebookF,
  instagram: FaInstagram,
  whatsapp: FaWhatsapp,
  x: FaXTwitter,
}

export function SocialRail() {
  // Only render links that have a real non-empty href
  const activeLinks = portfolioData.socialLinks.filter((link) => {
    if (!link.href?.startsWith('http')) return false
    if (link.icon === 'x') return portfolioData.showX
    if (link.icon === 'facebook' || link.icon === 'instagram') return portfolioData.showPersonalSocials
    return ['github', 'linkedin', 'whatsapp'].includes(link.icon)
  })

  // iOS Safari fix: translateZ(0) isolates backdrop-blur-xl into own compositing layer
  return (
    <aside
      aria-label="Social profiles"
      className="social-rail fixed bottom-0 left-0 top-20 z-40 hidden w-16 flex-col items-center border-r border-white/10 bg-[#07070b]/72 backdrop-blur-xl xl:flex [transform:translateZ(0)]"
    >
      <div className="mt-auto flex flex-col items-center gap-1 pb-7">
        {activeLinks.map((link) => {
          const Icon = icons[link.icon as keyof typeof icons] ?? FaGithub
          const tooltipId = `social-tooltip-${link.label.toLowerCase().replace(/\s+/g, '-')}`
          return (
            <a
              key={`${link.label}-${link.href}`}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              aria-describedby={tooltipId}
              className="group relative grid size-11 place-items-center text-[#aeb6c3] transition hover:bg-white/[.055] hover:text-white focus-visible:text-white"
            >
              <Icon aria-hidden="true" focusable="false" size={19} />
              <span
                id={tooltipId}
                role="tooltip"
                className="pointer-events-none absolute left-[52px] whitespace-nowrap border border-white/10 bg-[#0b0b10] px-3 py-2 text-xs uppercase tracking-[.18em] opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                {link.label}
              </span>
            </a>
          )
        })}
        <a href={`mailto:${portfolioData.email}`} aria-label="Email" className="group relative grid size-11 place-items-center text-[#aeb6c3] transition hover:bg-white/[.055] hover:text-white focus-visible:text-white"><Mail aria-hidden="true" size={19} /><span className="pointer-events-none absolute left-[52px] whitespace-nowrap border border-white/10 bg-[#0b0b10] px-3 py-2 text-xs uppercase tracking-[.18em] opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">Email</span></a>
        <span className="mt-4 h-12 w-px bg-gradient-to-b from-white/25 to-transparent" />
      </div>
    </aside>
  )
}
