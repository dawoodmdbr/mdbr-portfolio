export interface ExperienceSubEntry {
  period: string       // 'Fall 2025' | 'Spring 2026'
  sub: string           // course + instructor
  lines: string[]
}

export interface ExperienceEntry {
  role: string
  company: string
  subEntries?: ExperienceSubEntry[]  // used for TA (multi-period) entries
  period?: string                     // used for single-period entries (Enigmatix)
  sub?: string | null
  lines?: string[]
}

export const EXPERIENCES: ExperienceEntry[] = [
  {
    role: 'Teaching Assistant',
    company: 'FAST-NUCES · Faisalabad',
    subEntries: [
      {
        period: 'Fall 2025',
        sub: 'Programming Fundamentals · Dr. Tahir Farooq',
        lines: [
          'Evaluated C++ assignments and quizzes for first-year students — first TA role before finishing freshman year myself.',
          'Marked quizzes, assignments, and helped students debug their very first programs.',
        ],
      },
      {
        period: 'Spring 2026',
        sub: 'Object Oriented Programming · Dr. Tahir Farooq',
        lines: [
          'Designed and graded OOP assignments and quizzes for 60+ students across C++ class hierarchies, polymorphism, and design principles.',
          'Ran dedicated office hours turning compiler errors into plain English — making the semester survivable for a lot of people.',
        ],
      },
    ],
  },
  {
    role: 'Web Development Intern',
    company: 'Enigmatix Global',
    period: 'Jun 2024 – Aug 2024',
    sub: null,
    lines: [
      'Contributed to production web interfaces with React — first real exposure to codebase conventions, code review, and shipping under deadline.',
      'Turned a three-month internship into a crash course in how real software teams actually work.',
    ],
  },
]
