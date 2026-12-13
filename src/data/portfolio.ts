import { socialLinks } from '@/constants/social-links'
import { portfolioData as facts } from './portfolio-facts'
import { projectCovers } from './project-covers'

type ClientProjectDetails = {
  eyebrow: string
  role: string
  summary: string
  highlights: readonly string[]
  technologies: readonly string[]
  testimonial?: string
  launched?: string
}

export type PortfolioProject = (typeof facts.projects)[number] & {
  image: string
  clientProject?: boolean
  clientDetails?: ClientProjectDetails
}

const _projectDisplayOrder = [
  'NS ERP â€” Enterprise Resource Planning System',
  'Securex - CCTV & Security Service Management System',
  'AI Smart Campus System',
  'Aurelia Maison Paris â€” Luxury E-Commerce Platform',
  'Nur Foodes â€” Restaurant POS & Store ERP System',
  'Primeor Solutions â€” Internship Program Website',
  'CV Payment Reminder Automation',
  'Logistica',
  'Library Management Project',
  'Resumate AI â€” Conversational AI Resume Builder & ATS Optimization Platform',
  'Assessment Exam Platform',
] as const

const projects = [
  facts.projects[1],
  { ...facts.projects[0], clientProject: true, clientDetails: {
    eyebrow: 'CLIENT PROJECT · FULL-STACK E-COMMERCE',
    role: 'Sole developer · design, frontend and backend',
    summary: 'A client-commissioned Bangladeshi natural-food store, built, migrated and maintained as a live store.',
    highlights: [
      'Manual bKash Send Money with TrxID verification',
      'Full Pay, 50% Pay and Cash on Delivery',
      '“Order For” option (Self / Someone Else) with recipient name and phone for gift orders',
      'Delivery coverage across all 64 districts and their thanas',
    ],
    technologies: ['Next.js', 'React', 'Laravel 12', 'PHP 8.3', 'MySQL', 'Vercel', 'Nameflint cPanel'],
  } },
  facts.projects[2],
  facts.projects[3],
  facts.projects[4],
  facts.projects[5],
  facts.projects[6],
  facts.projects[7],
  facts.projects[9],
  facts.projects[10],
  facts.projects[11],
  facts.projects[8],
  facts.projects[12],
  facts.projects[14],
  facts.projects[13],
].map((project, index): PortfolioProject => ({ ...project, image: projectCovers[index] }))

export const portfolioData = {
  ...facts,
  projects,
  navLinks: [
    ...facts.navLinks.slice(0, 5),
    { label: 'Code', href: '#opensource' },
    ...facts.navLinks.slice(5),
  ],
  resumeHref: '/resume.pdf?v=2',
  resumeDownloadHref: '/Nazmus_Shakib_CV.pdf',
  linkedinUrl: socialLinks.linkedin,
  xUrl: socialLinks.x,
  socialLinks: [
    ...facts.socialLinks,
    { label: 'LinkedIn', href: socialLinks.linkedin, icon: 'linkedin' as const },
    { label: 'X (Twitter)', href: socialLinks.x, icon: 'x' as const },
    { label: 'Facebook', href: socialLinks.facebook, icon: 'facebook' as const },
    { label: 'WhatsApp', href: socialLinks.whatsapp, icon: 'whatsapp' as const },
  ],
}

export const projectSlug = (title: string) =>
  title.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

