export interface ExperienceSubEntry {
  period: string       // 'Fall 2025' | 'Spring 2026'
  sub: string           // course or role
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

export const PUBLICATION = {
  title: 'Revisiting Source-Code Analysis for Detecting Accessibility Smells in Modern JavaFX Applications',
  venue: 'Accepted at the SE4ALL Workshop, co-located with ICSE 2027 (Dublin)',
  role: 'Co-author',
}

export const EXPERIENCES: ExperienceEntry[] = [
  {
    role: 'Research Assistant — Software Accessibility',
    company: 'FAST-NUCES · Faisalabad',
    period: 'Oct 2026 – Present',
    sub: 'Supervised by Dr. Affan Rauf',
    lines: [
      'Co-authored a paper on accessibility smells in JavaFX apps, accepted at an ICSE 2027 workshop.',
      'Verified accessibility issues reported by a static-analysis tool in open-source JavaFX apps, running the apps to check 36 cases.',
    ],
  },
  {
    role: 'Technical Intern',
    company: 'Atlaze LLC · Remote',
    period: 'Jul 2026 – Oct 2026',
    sub: null,
    lines: [
      'Developed 3 custom Odoo modules for client ERP and e-commerce systems, including a per-line profit breakdown on sales orders and a credit/trade-account system integrated with WooCommerce.',
      'Built an Odoo 19 photo-selection portal that turns client selections into sale orders, deployed to a live client instance.',
      'Collaborated through Git, pull requests, and Odoo.sh staging.',
    ],
  },
  {
    role: 'Teaching Assistant',
    company: 'FAST-NUCES · Faisalabad',
    subEntries: [
      {
        period: 'Fall 2026',
        sub: 'Programming Fundamentals',
        lines: [
          'Designed and graded quizzes and assignments for a section of about 50 students.',
        ],
      },
      {
        period: 'Spring 2026',
        sub: 'Object Oriented Programming',
        lines: [
          'Designed and graded OOP assignments and quizzes for about 50 students across C++ class hierarchies, polymorphism, and design principles.',
          'Ran dedicated office hours turning compiler errors into plain English — making the semester survivable for a lot of people.',
        ],
      },
      {
        period: 'Fall 2025',
        sub: 'Programming Fundamentals',
        lines: [
          'Evaluated C++ assignments and quizzes for first-year students — my first TA role.',
          'Marked quizzes, assignments, and helped students debug their very first programs.',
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
  {
    role: 'President',
    company: 'FAST Photography Society',
    subEntries: [
      { period: 'Dec 2026 – Present',  sub: 'President',        lines: [] },
      { period: 'Aug 2026 – Nov 2026', sub: 'Photography Head', lines: [] },
      { period: 'Aug 2025 – Jul 2026', sub: 'General Member',   lines: [] },
    ],
  },
]
