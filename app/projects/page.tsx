import type { Metadata } from 'next'
import ProjectsClientPage from '@/components/projects/ProjectsClientPage'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Explore all projects by Sai Praveen Korubilli — AI/ML systems, full stack applications, data science, and agentic AI platforms.',
}

export default function ProjectsPage() {
  return <ProjectsClientPage />
}
