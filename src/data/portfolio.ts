import { socialLinks } from '@/constants/social-links'
import { portfolioData as facts } from './portfolio-facts'
import { projectCovers } from './project-covers'
import { RESUME_URL } from '@/constants/resume'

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

export type InternshipCardData = {
  company: string
  role: string
  period: string
  location: string
  summary: string
  outcomes: readonly string[]
  technologies: readonly string[]
  repositoryUrl?: string
  certificateUrl?: string
  projectName: string
  projectDescription: string
}

const appstickInternship: InternshipCardData = {
  ...facts.experience[0],
  summary: 'Contributed to the Logistica transport, courier and supply-shipment management project, working on Laravel/PHP implementation and database-related tasks.',
  outcomes: [
    'Contributed to Laravel/PHP implementation and reusable application logic.',
    'Performed database integrity checks and schema validation for shipment workflows.',
    'Supported debugging and consignment workflow logic.',
    'Worked in a team using Git and GitHub.',
  ],
  projectName: 'Logistica',
  projectDescription: 'Transport & courier.',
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
].map((project, index): PortfolioProject => {
  const image = projectCovers[index]
  if (project.title === 'AI Smart Campus System') {
    // TODO: Confirm whether the showcase README or CSE4204-8A-T07-ai-smart-campus-system is the correct repository.
    return { ...project, image, technologies: ['React', 'Vite', 'Laravel 12', 'Sanctum', 'MySQL', 'Gemini API'] }
  }
  if (project.title.startsWith('Nur Foodes')) {
    return { ...project, image, technologies: ['Laravel', 'MySQL', 'JavaScript', 'Vite', 'Laravel REST API', ...project.technologies.filter((tech) => tech !== 'Vite')] }
  }
  if (project.title.startsWith('Resumate AI')) {
    return { ...project, image, technologies: [...new Set([...project.technologies, 'OpenAI API', 'Supabase'])] }
  }
  if (project.title.startsWith('Aurelia Maison Paris')) {
    return { ...project, image, title: 'Aurelia Maison Paris — Luxury E-Commerce & Admin Suite', technologies: [...new Set([...project.technologies, 'Supabase'])] }
  }
  if (project.title.startsWith('Primeor Solutions')) {
    return { ...project, image, technologies: [...new Set([...project.technologies, 'Laravel 11 REST API'])] }
  }
  if (project.title === 'Assessment Exam Platform') {
    return { ...project, image, technologies: [...new Set([...project.technologies, 'PostgreSQL', 'Sanctum'])] }
  }
  if (project.title === 'CV Payment Reminder Automation') {
    // TODO: Add the project repository URL when it is available.
    return { ...project, image, githubUrl: '' }
  }
  if (project.title.startsWith('Dialed Coffee')) {
    const description = 'Responsive cold-brew landing page showcasing product variants, catalogue and ingredients.'
    return { ...project, image, description, summary: description, technologies: ['Responsive design', 'Vercel'] }
  }
  if (project.title === 'Logistica') return { ...project, image, date: 'Feb 2026 – Mar 2026' }
  return { ...project, image }
})

export const portfolioData = {
  ...facts,
  projects,
  appstickInternship,
  navLinks: [
    ...facts.navLinks.slice(0, 5),
    { label: 'Code', href: '#opensource' },
    ...facts.navLinks.slice(5),
  ],
  resumeHref: RESUME_URL,
  resumeDownloadHref: RESUME_URL,
  showPersonalSocials: false,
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
  title.startsWith('Aurelia Maison Paris')
    ? 'aurelia-maison-paris-luxury-e-commerce-platform'
    : title.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

