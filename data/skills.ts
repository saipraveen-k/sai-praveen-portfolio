export type SkillLevel = 'Advanced' | 'Intermediate' | 'Beginner'

export interface Skill {
  name: string
  level: SkillLevel
}

export interface SkillCategory {
  id: string
  title: string
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    skills: [
      { name: 'C', level: 'Advanced' },
      { name: 'C++', level: 'Advanced' },
      { name: 'Python', level: 'Intermediate' },
      { name: 'Java', level: 'Intermediate' },
      { name: 'JavaScript', level: 'Intermediate' },
      { name: 'TypeScript', level: 'Beginner' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI / Machine Learning',
    skills: [
      { name: 'Machine Learning', level: 'Intermediate' },
      { name: 'NLP', level: 'Intermediate' },
      { name: 'Generative AI / LLMs', level: 'Intermediate' },
      { name: 'Agentic AI', level: 'Intermediate' },
      { name: 'Computer Vision', level: 'Intermediate' },
      { name: 'Deep Learning', level: 'Beginner' },
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    skills: [
      { name: 'Pandas', level: 'Advanced' },
      { name: 'NumPy', level: 'Advanced' },
      { name: 'Power BI', level: 'Intermediate' },
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    skills: [
      { name: 'HTML', level: 'Advanced' },
      { name: 'CSS', level: 'Advanced' },
      { name: 'React', level: 'Intermediate' },
      { name: 'Next.js', level: 'Intermediate' },
      { name: 'Node.js', level: 'Intermediate' },
      { name: 'Express.js', level: 'Intermediate' },
      { name: 'FastAPI', level: 'Beginner' },
      { name: 'Flask', level: 'Beginner' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: [
      { name: 'SQL', level: 'Advanced' },
      { name: 'PostgreSQL', level: 'Advanced' },
      { name: 'MySQL', level: 'Advanced' },
      { name: 'MongoDB', level: 'Advanced' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Infrastructure',
    skills: [
      { name: 'Git', level: 'Advanced' },
      { name: 'GitHub', level: 'Advanced' },
      { name: 'Firebase', level: 'Advanced' },
      { name: 'Supabase', level: 'Advanced' },
      { name: 'Docker', level: 'Intermediate' },
      { name: 'AWS', level: 'Beginner' },
      { name: 'Linux', level: 'Beginner' },
    ],
  },
]

export const allSkills = skillCategories.flatMap((cat) => cat.skills)

export const skillsByLevel = (level: SkillLevel): Skill[] =>
  allSkills.filter((s) => s.level === level)
