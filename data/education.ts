export interface Degree {
  id: string
  institution: string
  degree: string
  field: string
  duration: string
  startYear: number
  endYear?: number
  currentYear?: string
  cgpa?: string
  status: 'current' | 'completed'
  location?: string
  highlights: string[]
}

export interface MinorProgram {
  id: string
  title: string
  institution: string
  status: 'current' | 'completed'
}

export const primaryDegree: Degree = {
  id: 'btech-aiml',
  institution: 'Aditya University',
  degree: 'B.Tech',
  field: 'Artificial Intelligence and Machine Learning',
  duration: '2025 – 2028',
  startYear: 2025,
  endYear: 2028,
  currentYear: '3rd Year',
  cgpa: '7.5',
  status: 'current',
  location: 'Andhra Pradesh, India',
  highlights: [
    'Specialization in Artificial Intelligence and Machine Learning',
    'Minor stream: Cognitive Analysis',
    'Minor degree: Quantum Computing',
    'Active in hackathons and technology communities',
  ],
}

export const minorPrograms: MinorProgram[] = [
  {
    id: 'cognitive-analysis',
    title: 'Minor Stream — Cognitive Analysis',
    institution: 'Aditya University',
    status: 'current',
  },
  {
    id: 'quantum-computing',
    title: 'Minor Degree — Quantum Computing',
    institution: 'Aditya University',
    status: 'current',
  },
]
