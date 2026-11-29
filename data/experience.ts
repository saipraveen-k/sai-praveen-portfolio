export interface Experience {
  id: string
  role: string
  organization: string
  type: 'internship' | 'training' | 'founding' | 'creative'
  duration: string
  startDate?: string
  endDate?: string
  location?: string
  description: string
  highlights: string[]
  skills?: string[]
  isCurrent?: boolean
}

export const experiences: Experience[] = [
  {
    id: 'vyapti-quantum',
    role: 'Quantum Computing Industrial Trainee',
    organization: 'Vyapti Resonance Residence Pvt. Ltd.',
    type: 'training',
    duration: '8 weeks',
    endDate: '17 July 2026',
    description:
      'Completed an 8-week industrial training program focused on quantum computing fundamentals, algorithms, and emerging applications.',
    highlights: [
      'Completed structured 8-week quantum computing curriculum',
      'Studied quantum algorithms and their computational advantages',
      'Explored quantum computing applications in AI and optimization',
    ],
    skills: ['Quantum Computing', 'Quantum Algorithms'],
  },
  {
    id: 'future-interns-ml',
    role: 'Machine Learning Intern',
    organization: 'Future Interns',
    type: 'internship',
    duration: '1 month',
    startDate: '17 March 2026',
    endDate: '17 April 2026',
    description:
      'Completed a machine learning internship covering applied ML projects across forecasting, NLP, and intelligent screening systems.',
    highlights: [
      'Sales forecasting using time-series modeling',
      'NLP-based support ticket classification',
      'AI-powered resume screening system development',
    ],
    skills: ['Machine Learning', 'NLP', 'Python', 'Scikit-learn'],
  },
  {
    id: 'plasmid-ai',
    role: 'AI Internship / Industrial Training',
    organization: 'Plasmid',
    type: 'internship',
    duration: 'See organization for details',
    description:
      'Completed a combined AI internship and industrial training program at Plasmid, focused on applied AI development.',
    highlights: [
      'Applied AI development and research',
      'Industrial training component',
    ],
    skills: ['Artificial Intelligence', 'Applied AI'],
  },
  {
    id: 'millennium-ds',
    role: 'Data Science Intern',
    organization: 'Millennium Software Solutions',
    type: 'internship',
    duration: 'See organization for details',
    description:
      'Data science internship at Millennium Software Solutions. Exact dates and project scope to be confirmed with the organization.',
    highlights: [
      'Data science project work',
      'Applied analytics and modeling',
    ],
    skills: ['Data Science', 'Python', 'Analytics'],
  },
  {
    id: 'millennium-trainee',
    role: 'Industrial Trainee',
    organization: 'Millennium Software Solutions',
    type: 'training',
    duration: 'See organization for details',
    description:
      'Industrial training program at Millennium Software Solutions. Exact dates and scope to be confirmed with the organization.',
    highlights: ['Industrial training in software solutions'],
    skills: ['Software Development'],
  },
  {
    id: 'nextgen-builders',
    role: 'Founder',
    organization: 'NextGen Builders',
    type: 'founding',
    duration: 'Ongoing',
    isCurrent: true,
    description:
      'Founded and led a technology-focused community centered on learning, collaborative building, and innovation. Building a space for developers and engineers to connect, grow, and create together.',
    highlights: [
      'Founded a technology learning and building community',
      'Organized collaborative projects and learning initiatives',
      'Built a network of developers focused on emerging technologies',
    ],
    skills: ['Leadership', 'Community Building', 'Strategy'],
  },
  {
    id: 'content-creator',
    role: 'Content Creator',
    organization: 'Independent',
    type: 'creative',
    duration: 'Ongoing',
    isCurrent: true,
    description:
      'Creates content in the technology and AI space, sharing knowledge and insights with an online audience.',
    highlights: [
      'Technology and AI content creation',
      'Knowledge sharing in the developer community',
    ],
    skills: ['Content Creation', 'Communication'],
  },
]
