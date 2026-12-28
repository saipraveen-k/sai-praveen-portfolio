import HeroSection from '@/components/hero/HeroSection'
import AboutSection from '@/components/about/AboutSection'
import ProjectsSection from '@/components/projects/ProjectsSection'
import SkillsSection from '@/components/skills/SkillsSection'
import ExperienceSection from '@/components/experience/ExperienceSection'
import AchievementsSection from '@/components/achievements/AchievementsSection'
import EducationSection from '@/components/education/EducationSection'
import ContactSection from '@/components/contact/ContactSection'
import TerminalSection from '@/components/terminal/TerminalSection'
import GitHubSection from '@/components/github/GitHubSection'

export const revalidate = 3600

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <TerminalSection />
      <ExperienceSection />
      <AchievementsSection />
      <GitHubSection />
      <EducationSection />
      <ContactSection />
    </>
  )
}
