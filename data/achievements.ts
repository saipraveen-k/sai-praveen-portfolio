export type AchievementType = 'hackathon' | 'competition' | 'certification' | 'showcase'

export interface Achievement {
  id: string
  title: string
  event: string
  organizer?: string
  rank: string
  year: number | string
  description: string
  type: AchievementType
  projectName?: string
  note?: string
  certificateUrl?: string
  verificationUrl?: string
}

export const achievements: Achievement[] = [
  {
    id: 'terrathon-2026',
    title: '1st Place',
    event: 'TerraTHON 2026',
    organizer: 'SRM University–AP',
    rank: '1st Place',
    year: 2026,
    description:
      'Won first place at TerraTHON 2026, a hackathon hosted by SRM University–AP.',
    type: 'hackathon',
  },
  {
    id: 'ieee-yesist12-2026',
    title: '1st Place — Preliminary Round',
    event: 'IEEE YESIST12 2026',
    rank: '1st Place — Preliminary Round',
    year: 2026,
    description:
      'Secured 1st place in the preliminary round of IEEE YESIST12 2026 with the JEEVA RAKSHA project, qualifying for the international grand finale.',
    type: 'competition',
    projectName: 'JEEVA RAKSHA',
    note: 'Qualified for the international grand finale. Final placement to be confirmed.',
  },
  {
    id: 'ey-techathon-6',
    title: 'Rank 1 — Round 1',
    event: 'EY Techathon 6.0',
    organizer: 'Ernst & Young',
    rank: 'Rank 1 in Round 1',
    year: 2026,
    description:
      'Achieved Rank 1 in Round 1 of EY Techathon 6.0 with a reported perfect score of 100.',
    type: 'competition',
    note: 'Score as reported. Rank 1 is for Round 1 only.',
  },
  {
    id: 'hackspirit-2025',
    title: 'Top 10 Finalist',
    event: 'HackSpirit Hackathon 2025',
    rank: 'Top 10',
    year: 2025,
    description:
      'Placed in the Top 10 at HackSpirit Hackathon 2025, leading the team as Team Lead.',
    type: 'hackathon',
    note: 'Team Lead',
  },
  {
    id: 'hacxlerate-2026',
    title: '1st Place — Round 1',
    event: 'HacXLerate 2026',
    rank: '1st Place — Round 1',
    year: 2026,
    description:
      'Won 1st place in Round 1 of HacXLerate 2026.',
    type: 'hackathon',
    note: 'Round 1 winner. Overall event placement not claimed.',
  },
  {
    id: 'quantum-training-2026',
    title: 'Completion Certificate',
    event: 'Quantum Computing Industrial Training',
    organizer: 'Vyapti Resonance Residence Pvt. Ltd.',
    rank: 'Completed',
    year: 2026,
    description:
      'Completed 8 weeks of structured quantum computing industrial training, covering quantum algorithms, circuits, and emerging applications.',
    type: 'certification',
  },
  {
    id: 'ai-build-2026',
    title: 'Project Showcase',
    event: 'AI Build 2026',
    rank: 'Participant — Project Showcase',
    year: 2026,
    description:
      'Showcased the IntentIQ project at AI Build 2026.',
    type: 'showcase',
    projectName: 'IntentIQ',
  },
  {
    id: 'idea-spark-2026',
    title: 'Project Showcase',
    event: 'Idea Spark 2026',
    rank: 'Participant — Project Showcase',
    year: 2026,
    description:
      'Showcased the MindSpark project at Idea Spark 2026.',
    type: 'showcase',
    projectName: 'MindSpark',
  },
]

export const hackathonAchievements = achievements.filter(
  (a) => a.type === 'hackathon' || a.type === 'competition',
)
