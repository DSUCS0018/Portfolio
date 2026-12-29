export const profile = {
  name: 'Rakshith Ignatius R',
  firstName: 'Rakshith',
  tagline: 'Building reliable software. Automating everything else.',
  location: 'Bengaluru, India',
  email: 'rakshithignatius@gmail.com',
  phone: '+91 93531 52727',
  phoneHref: 'tel:+919353152727',
  summary:
    'B.Tech CSE (2026) engineer specializing in test automation, CI/CD quality gates, functional/regression/API testing, and LLM-powered automation pipelines. Recognized among top performers at NASSCOM Innovation Event, Mumbai (2026). Agile Scrum Master building reliable, production-grade web and farmer-facing agritech platforms.',
  resume: '/Rakshith_Ignatius_R_Resume.pdf',
  github: 'https://github.com/RAKSHITH13IGNATIUS',
  linkedin: 'https://www.linkedin.com/in/rakshith-ignatius/',
}

export type SkillGroup = {
  title: string
  icon: 'automation' | 'testing' | 'process' | 'languages' | 'tools' | 'web' | 'analytics'
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    title: 'Test Automation',
    icon: 'automation',
    items: ['Selenium WebDriver', 'PyTest', 'Page Object Model (POM)', 'Allure Reports', 'axe (WCAG)'],
  },
  {
    title: 'Testing Types',
    icon: 'testing',
    items: ['Manual', 'Functional', 'Regression', 'E2E', 'API', 'Smoke', 'Accessibility'],
  },
  {
    title: 'QA Process',
    icon: 'process',
    items: ['Test Case Design & Execution', 'JIRA', 'STLC', 'SDLC', 'Agile/Scrum'],
  },
  { title: 'Languages', icon: 'languages', items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL'] },
  {
    title: 'Tools & CI/CD',
    icon: 'tools',
    items: ['Postman', 'Git', 'GitHub Actions', 'Docker', 'Lighthouse', 'Linux'],
  },
  {
    title: 'Web & Data',
    icon: 'web',
    items: ['React', 'Next.js', 'FastAPI', 'REST APIs', 'PostgreSQL', 'Supabase', 'MongoDB'],
  },
  {
    title: 'Analytics',
    icon: 'analytics',
    items: ['A/B Testing', 'Funnel & Cohort Analysis', 'Mixpanel', 'Google Analytics', 'Power BI'],
  },
]

export type Link = { label: string; href: string }

export type Experience = {
  role: string
  company: string
  location: string
  period: string
  tags: string[]
  bullets: string[]
  links: Link[]
}

export const experience: Experience[] = [
  {
    role: 'Freelance AI Automation Engineer',
    company: 'BigHaat Agro Pvt. Ltd. (Kisan Vedika Blog)',
    location: 'Remote',
    period: '2026 – Present',
    tags: ['n8n', 'LLMs', 'Webhooks', 'REST APIs', 'Automated QA'],
    bullets: [
      'Built an n8n & LLM automation pipeline (webhooks, REST APIs, structured HTML output, automated QA checks) taking 739 SEO briefs across crops, pests, nutrition, and govt schemes to 750 long-form drafts (~1,200 words avg), tracked to Completed.',
      'Delivered CMS-ready articles live on bighaat.com, including Climate-Smart Farming and Paddy Zinc Deficiency: Khaira Disease (ranked #1 search result).',
    ],
    links: [
      { label: 'Kisan Vedika Blog', href: 'https://www.bighaat.com/kisan-vedika/blogs' },
      {
        label: 'Climate-Smart Farming',
        href: 'https://www.bighaat.com/kisan-vedika/blogs/climate-smart-farming-how-to-protect-crops-from-extreme-weather',
      },
      {
        label: 'Paddy Zinc Deficiency',
        href: 'https://www.bighaat.com/kisan-vedika/blogs/paddy-zinc-deficiency-khaira-disease',
      },
    ],
  },
  {
    role: 'Software Development Intern',
    company: 'Florix Technologies',
    location: 'Bengaluru',
    period: 'Feb 2026 – Jun 2026',
    tags: ['Next.js 14', 'Supabase', 'PostgreSQL', 'RLS & RBAC', 'Cloudflare Pages', 'Vercel'],
    bullets: [
      'Designed, built, tested, and deployed Arambha LMS (Next.js 14, Supabase PostgreSQL & Auth) to Cloudflare Pages via GitHub CI/CD; Lighthouse scores: Performance >85, SEO >90.',
      'Architected normalized PostgreSQL schema with Row-Level Security (RLS) and RBAC for learner, trainer, and admin roles.',
      'Built the CA-Poojari portal (SSR, dynamic routing, webinar registration, authenticated CRUD admin dashboard) on Vercel, and deployed handwritingaone.com WordPress end-to-end.',
    ],
    links: [{ label: 'handwritingaone.com', href: 'https://handwritingaone.com' }],
  },
]

export type ProjectCategory = 'qa' | 'fullstack' | 'data'
export type ProjectStatus = 'Completed' | 'Working' | 'Seed-Funded'

export type Explainer = {
  overview: string
  architecture: string[]
  impact: string[]
}

export type Project = {
  id: string
  title: string
  subtitle: string
  year: string
  status: ProjectStatus
  award?: string
  categories: ProjectCategory[]
  description: string
  tech: string[]
  links: Link[]
  hue: [string, string]
  explainer: Explainer
}

export const projectFilters: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'qa', label: 'QA & Automation' },
  { id: 'fullstack', label: 'Full-Stack & AI' },
  { id: 'data', label: 'Data' },
]

export const projects: Project[] = [
  {
    id: 'quality-gate',
    title: 'E-Commerce Quality Gate',
    subtitle: 'Test Automation Framework',
    year: '2026',
    status: 'Completed',
    categories: ['qa'],
    description:
      'Pre-deployment quality gate with Selenium, PyTest, POM, REST API test seeding, parallel 404 link/image checks (ThreadPoolExecutor), axe WCAG scans, Allure reporting, and Docker + GitHub Actions CI blocking faulty builds.',
    tech: ['Selenium', 'PyTest', 'POM', 'Allure', 'axe', 'Docker', 'GitHub Actions'],
    links: [],
    hue: ['#09090B', '#3F3F46'],
    explainer: {
      overview:
        'A single pre-deployment run that tests an online store’s user journeys and its overall site health, then blocks the release if anything fails.',
      architecture: [
        'Search, cart and checkout flows are automated with Selenium WebDriver and PyTest, organised with the Page Object Model so each page’s locators and actions live in one place.',
        'Test data is seeded through REST APIs using Python requests, so suites start from a known state without slow UI setup.',
        'A ThreadPoolExecutor checks every link and image in parallel for 404s, while axe runs a WCAG accessibility scan on each page.',
        'All results land in one Allure report; the suite runs in Docker on GitHub Actions and fails the build when the gate fails.',
      ],
      impact: [
        'User journeys, broken links and accessibility are verified together in one run instead of three separate passes.',
        'Faulty builds are stopped in CI before they reach production.',
      ],
    },
  },
  {
    id: 'senipy',
    title: 'SENIPY',
    subtitle: 'Voice-Enabled Elderly Companion App',
    year: '2024–2025',
    status: 'Seed-Funded',
    award: 'Global Summit Finalist 2025',
    categories: ['fullstack'],
    description:
      'Voice-enabled health companion with medication reminders, cognitive games, and analytics. Seed-funded by DERBI Foundation; ran A/B tests, funnel & cohort analysis; Scrum Master for a 4-member team.',
    tech: ['TypeScript', 'FastAPI', 'Supabase', 'Mixpanel', 'GitHub Actions', 'JIRA'],
    links: [
      { label: 'GitHub', href: 'https://github.com/RAKSHITH13IGNATIUS/Senipy_' },
      { label: 'Live Demo', href: 'https://senipy.vercel.app' },
    ],
    hue: ['#18181B', '#52525B'],
    explainer: {
      overview:
        'A voice-first health and sustainable-habits companion for elderly users, combining medication reminders, cognitive games and health analytics.',
      architecture: [
        'TypeScript front end with voice interaction, backed by a FastAPI service.',
        'Supabase provides the database and authentication layer.',
        'Mixpanel and Google Analytics capture product events for experiments and retention tracking.',
        'Builds are automated with GitHub Actions; technical documentation is maintained in LaTeX.',
      ],
      impact: [
        'Global Summit 2025 Finalist and seed-funded by the DERBI Foundation.',
        'A/B tests, funnel (drop-off) and cohort (retention) analysis surfaced usability issues and validated improvements across iterations.',
        'Led a 4-member team as Scrum Master in JIRA.',
      ],
    },
  },
  {
    id: 'ai-content-pipeline',
    title: 'AI Content Automation Pipeline',
    subtitle: 'LLM Publishing Workflow',
    year: '2025',
    status: 'Completed',
    categories: ['fullstack', 'qa'],
    description:
      'End-to-end n8n, OpenAI API, Python, webhooks, and REST API pipeline generating 1,000+ SEO blog posts & matching images with an AI QA review step.',
    tech: ['n8n', 'OpenAI API', 'Python', 'Webhooks', 'REST APIs'],
    links: [{ label: 'GitHub', href: 'https://github.com/RAKSHITH13IGNATIUS/7-Mini-Automation-tools-' }],
    hue: ['#09090B', '#27272A'],
    explainer: {
      overview:
        'An automation pipeline that turns content briefs into published, illustrated SEO articles with no manual steps in between.',
      architecture: [
        'n8n orchestrates the flow, chaining content APIs into an LLM writing step via the OpenAI API.',
        'Python and webhooks connect the stages and hand finished work to CMS publishing over REST APIs.',
        'A matching image is generated for every post.',
        'An AI-based quality-assurance step reviews each generated article before export.',
      ],
      impact: [
        '1,000+ SEO blog posts and 1,000+ matching images generated with zero manual intervention.',
        'Per-article turnaround cut from hours to minutes.',
      ],
    },
  },
  {
    id: 'freshminder',
    title: 'FreshMinder',
    subtitle: 'Food Safety & Expiry Tracking App',
    year: '2024–Present',
    status: 'Working',
    award: '₹1.2L DERBI Seed Grant',
    categories: ['fullstack'],
    description:
      'FastAPI & React mobile-first app preventing food waste. Awarded ₹1.2L seed grant from DERBI Foundation and recognized by DSU E-Cell (2026).',
    tech: ['FastAPI', 'React', 'REST APIs', 'JIRA'],
    links: [
      { label: 'GitHub', href: 'https://github.com/RAKSHITH13IGNATIUS/freshminder' },
      {
        label: 'DSU E-Cell Recognition',
        href: 'https://www.linkedin.com/feed/update/urn:li:activity:7445525910025547776/',
      },
    ],
    hue: ['#27272A', '#09090B'],
    explainer: {
      overview:
        'A mobile-first app that tracks food expiry dates so households waste less and eat safely.',
      architecture: [
        'A FastAPI back end exposes REST APIs for food items and expiry tracking.',
        'A React mobile-first interface consumes those APIs.',
        'Sprint planning and backlog grooming are run in JIRA.',
      ],
      impact: [
        'Awarded a ₹1.2 Lakh seed grant by the DERBI Foundation.',
        'Recognised by the DSU E-Cell (2026).',
        'Scrum Master for the team’s sprints.',
      ],
    },
  },
  {
    id: 'churn-rfm',
    title: 'Customer Churn & RFM Analytics',
    subtitle: 'ETL & BI Pipeline',
    year: '2024',
    status: 'Completed',
    categories: ['data'],
    description:
      'Python, SQL, and Power BI ETL pipeline processing 50,000+ records for customer segmentation and churn-risk dashboards.',
    tech: ['Python', 'SQL', 'Power BI', 'ETL'],
    links: [],
    hue: ['#3F3F46', '#09090B'],
    explainer: {
      overview:
        'An analytics pipeline that segments customers by Recency, Frequency and Monetary value and flags churn risk.',
      architecture: [
        'Python handles extraction and transformation of raw customer records.',
        'SQL models the cleaned data for segmentation and churn features.',
        'Power BI dashboards present customer segments and churn-risk views.',
      ],
      impact: [
        'Processes 50,000+ records end to end.',
        'Gives a clear view of which customer segments are at risk of churning.',
      ],
    },
  },
]

export type Article = {
  title: string
  year: string
  topic: string
  excerpt: string
  href?: string
}

export const articles: Article[] = [
  {
    title: 'Could Microsoft’s Majorana Chip Be the Quantum Breakthrough I’ve Been Hoping For?',
    year: '2024',
    topic: 'Quantum Computing',
    excerpt:
      'Exploring Majorana chip technology, technical innovations, and quantum computing implications.',
  },
  {
    title: 'A Fraction Behind: The Science of Living in the Past',
    year: '2024',
    topic: 'Neuroscience',
    excerpt:
      'The neuroscience of the ~80ms perception delay between sensory input and conscious reality.',
  },
]

export const education = [
  {
    school: 'Dayananda Sagar University, Bengaluru',
    detail: 'B.Tech, Computer Science & Engineering',
    period: '2022 – 2026',
  },
  {
    school: 'Sri Adichunchanagiri PU College, Shivamogga',
    detail: 'Pre-University (Science) · 83%',
    period: '2022',
  },
  {
    school: 'St. Charles High School, Bhadravathi',
    detail: 'Class X (State Board) · 89%',
    period: '2020',
  },
]

export const achievements: { title: string; detail: string; href?: string }[] = [
  {
    title: 'NASSCOM Innovation Event, Mumbai',
    detail: 'Top Performer · Feb 2026 · represented Florix Technologies',
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:7433903717231271936/',
  },
  {
    title: 'Global Summit 2025 Finalist',
    detail: 'SENIPY',
    href: 'https://www.linkedin.com/posts/rakshith-ignatius_techglobalsummit-innovationjourney-engineeringideas-activity-7272667713150361600-croi',
  },
  { title: 'DERBI Foundation Seed Fund Recipient', detail: '2024' },
  { title: 'DSU Code Red 24-Hour Hackathon', detail: '2024' },
  { title: 'AzDevHack', detail: 'Azure & GitHub Copilot Hackathon · 2025' },
  { title: 'NASA Space Apps Challenge', detail: 'Team Lead' },
  { title: 'Ideaverse 2K25 Hackathon', detail: 'Organiser' },
  { title: 'RINEX', detail: 'Campus Ambassador' },
]

export const certifications = [
  { title: 'GitHub Copilot + Azure Workshop', issuer: 'Microsoft', year: '2024' },
  { title: 'Data Science using Python', issuer: 'NPTEL', year: '2025' },
  { title: 'Introduction to IoT', issuer: 'NPTEL', year: '2024' },
  {
    title: 'Agentic AI: From Learners to Builders',
    issuer: 'IBM',
    year: '2025',
    href: 'https://www.linkedin.com/posts/rakshith-ignatius_agentic-ai-from-learners-to-builders-activity-7366769774351040512-9KoF',
  },
  { title: 'SQL for Everyone', issuer: 'Udemy', year: '' },
] as { title: string; issuer: string; year: string; href?: string }[]

export const stats = [
  { value: '750', label: 'agritech articles automated for BigHaat' },
  { value: '1,000+', label: 'SEO posts shipped by an AI pipeline' },
  { value: '₹1.2L', label: 'seed grant for FreshMinder' },
  { value: '50K+', label: 'records through an ETL pipeline' },
]
