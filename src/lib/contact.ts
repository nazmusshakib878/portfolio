import { z } from 'zod'

export const projectTypeOptions = [
  'Full-Time / Engineering Role',
  'Laravel Backend Development',
  'Full Stack Web Application',
  'Next.js & React Frontend',
  'AI API Integration',
  'Technical Consultation / Other',
] as const

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(100, 'Maximum 100 characters.'),
  email: z.string().trim().email('Enter a valid email address.').max(254),
  projectType: z.enum(projectTypeOptions, { error: 'Please select an inquiry topic.' }),
  message: z.string().trim().min(10, 'Please write at least 10 characters.').max(1000, 'Maximum 1000 characters.'),
  company: z.string().max(0).optional(),
})

export type ContactValues = z.infer<typeof contactSchema>
