import type { ComponentType } from 'react'
import { Bot, Braces } from 'lucide-react'
import {
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiLaravel,
  SiMysql,
  SiN8N,
  SiNextdotjs,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from 'react-icons/si'

export type SkillGroup = 'Backend' | 'Frontend' | 'Also work with'

type SkillIcon = ComponentType<{
  size?: number | string
  className?: string
  'aria-hidden'?: boolean
}>

export type Skill = {
  name: string
  icon: SkillIcon
  group: SkillGroup
  aliases?: string[]
  note?: string
  hoverColor: string
}

export const skills: Skill[] = [
  { name: 'Laravel', icon: SiLaravel, group: 'Backend', aliases: ['Laravel 12', 'Laravel MVC', 'Laravel REST API', 'Laravel 11 REST API'], hoverColor: '#ff2d20' },
  { name: 'PHP', icon: SiPhp, group: 'Backend', aliases: ['PHP 8.2', 'PHP 8.3'], hoverColor: '#8892bf' },
  { name: 'MySQL', icon: SiMysql, group: 'Backend', hoverColor: '#00758f' },
  { name: 'REST APIs', icon: Braces, group: 'Backend', aliases: ['REST API', 'Laravel REST API', 'Laravel 11 REST API'], note: 'Laravel Sanctum · OAuth 2.0 · RBAC', hoverColor: '#69e6cd' },
  { name: 'Next.js', icon: SiNextdotjs, group: 'Frontend', aliases: ['Next', 'Next.js 16'], hoverColor: '#ffffff' },
  { name: 'React', icon: SiReact, group: 'Frontend', aliases: ['React 18', 'React 19'], hoverColor: '#61dafb' },
  { name: 'TypeScript', icon: SiTypescript, group: 'Frontend', hoverColor: '#3178c6' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, group: 'Frontend', aliases: ['Tailwind', 'Tailwind CSS 3', 'Tailwind CSS 4'], hoverColor: '#38bdf8' },
  { name: 'PostgreSQL', icon: SiPostgresql, group: 'Also work with', hoverColor: '#4169e1' },
  { name: 'Supabase', icon: SiSupabase, group: 'Also work with', aliases: ['Supabase JavaScript Client'], hoverColor: '#3ecf8e' },
  { name: 'Vite', icon: SiVite, group: 'Also work with', hoverColor: '#a78bfa' },
  { name: 'OpenAI API', icon: Bot, group: 'Also work with', aliases: ['OpenAI'], hoverColor: '#10a37f' },
  { name: 'Gemini API', icon: SiGooglegemini, group: 'Also work with', aliases: ['Gemini AI', 'Google Gemini AI'], hoverColor: '#8ab4f8' },
  { name: 'Git', icon: SiGit, group: 'Also work with', hoverColor: '#f05032' },
  { name: 'GitHub', icon: SiGithub, group: 'Also work with', hoverColor: '#f0f6fc' },
  { name: 'Postman', icon: SiPostman, group: 'Also work with', hoverColor: '#ff6c37' },
  { name: 'n8n', icon: SiN8N, group: 'Also work with', hoverColor: '#ea4b71' },
]

// TODO: Decide whether to include Docker, Vue.js, and Bootstrap; leave them out for now.
