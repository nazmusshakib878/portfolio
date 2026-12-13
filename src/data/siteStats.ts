import { portfolioData } from '@/data/portfolio'

// Values are derived from the portfolio facts rather than duplicated in views.
export const siteStats = {
  cgpa: portfolioData.education.find((item) => item.type === 'degree')?.cgpa ?? portfolioData.currentCgpa,
  projects: portfolioData.projects.length,
  liveClientProjects: portfolioData.projects.filter((project) => project.clientProject).length,
  training: portfolioData.laravelTrainingHours,
  publications: portfolioData.publications.length,
}
