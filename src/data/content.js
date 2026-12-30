export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
]

export const SECTION_LABELS = [
  'Hero',
  'About',
  'Skills',
  'Work',
  'Experience',
  'Education',
  'Contact',
]

export const SKILL_CATEGORIES = [
  {
    name: 'Frontend',
    skills: ['React.js', 'JavaScript (ES6+)', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'Flutter'],
  },
  {
    name: 'Backend',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'Python', 'PHP', 'Java', 'REST APIs'],
  },
  {
    name: 'AI / ML',
    skills: [
      'OpenAI APIs',
      'Hugging Face APIs',
      'Generative AI',
      'AI Chatbots',
      'AI Automation',
      'NLP',
      'Prompt Engineering',
    ],
  },
  {
    name: 'Databases',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'Firebase', 'Redis'],
  },
  {
    name: 'E-commerce & CMS',
    skills: ['Shopify', 'WordPress'],
  },
  {
    name: 'Tools & Platforms',
    skills: ['Git & GitHub', 'Docker', 'AWS', 'n8n', 'Claude Code', 'Postman', 'Figma', 'Linux'],
  },
]

export const FEATURED_PROJECT = {
  title: 'NyaayVaad',
  subtitle: 'AI Legal Assistant',
  description:
    'A conversational AI platform that helps people with common legal needs. Users describe what happened, the assistant asks follow-up questions, and it turns the conversation into structured legal documents.',
  tech: ['React.js', 'FastAPI'],
  points: [
    'Conversational legal guidance',
    'Intelligent follow-up questions',
    'FastAPI backend with AI orchestration',
    'Automated document generation',
  ],
  url: null,
}

export const PROJECTS = [
  {
    title: 'Insurance Data Retrieval',
    subtitle: 'Automated a PAN verification workflow that used to need three people. In production at a life insurer',
    tags: 'AI Automation',
    ai: true,
  },
  {
    title: 'SprintCart',
    subtitle: 'Multi-service business platform with Pari AI, an assistant that can act on products and services',
    tags: 'React · FastAPI · OpenAI',
    ai: true,
  },
  {
    title: 'AI Resume Screening',
    subtitle: 'Reads resumes, stores candidate details and matches them to job descriptions',
    tags: 'Python · Hugging Face',
    ai: true,
  },
  {
    title: 'BOQ & Material Management',
    subtitle: 'Mobile-first stock, site requests and reports for a construction company, with an Android app',
    tags: 'React · FastAPI · PostgreSQL',
  },
  {
    title: 'Channel Partner Platform',
    subtitle: 'Referrals, site visits, bookings and commissions for a real estate developer',
    tags: 'React · FastAPI · Flutter',
  },
  {
    title: '26 Retails',
    subtitle: 'Affiliate and influencer commerce platform. Currently in progress',
    tags: 'E-commerce',
  },
  {
    title: 'BeautyBarn',
    subtitle: 'E-commerce analytics dashboard for a beauty retailer',
    tags: 'React · Analytics',
  },
  {
    title: 'Real-Time Chat',
    subtitle: 'Live messaging with sign-in and message history',
    tags: 'React · Supabase',
  },
  {
    title: 'Just Fine Love',
    subtitle: 'Jewellery e-commerce store',
    tags: 'Shopify',
  },
  {
    title: 'Travel to Revel',
    subtitle: 'Travel blog and portal',
    tags: 'WordPress',
  },
  {
    title: 'YoloGaming',
    subtitle: 'Gaming content platform',
    tags: 'WordPress',
  },
  {
    title: 'KashFlow',
    subtitle: 'Expense tracker that fills itself in from bank SMS and UPI alerts',
    tags: 'Flutter · Kotlin · FastAPI',
    url: '/KashFlow.apk',
    download: 'APK download',
    cta: 'Download ↓',
  },
]

export const STATS = [
  { num: '2022', label: 'Building since' },
  { num: String(PROJECTS.length + 1), label: 'Projects built' },
  // + 1 for the featured project, which is AI too
  { num: String(PROJECTS.filter((p) => p.ai).length + 1), label: 'Powered by AI' },
]

export const EXPERIENCE = {
  company: 'Binary Stitch',
  role: 'Software Developer / Techno-Functional Developer',
  period: '2022 – Present',
  desc: 'I joined part-time during my MCA and stayed on after completing it. I work on both sides of a project: building full-stack and AI applications, and working directly with clients from the first requirement to delivery.',
  stack: [
    'React.js',
    'Node.js',
    'FastAPI',
    'Python',
    'PHP',
    'OpenAI APIs',
    'Hugging Face',
    'PostgreSQL',
    'MongoDB',
    'Shopify',
    'WordPress',
  ],
}

export const RESPONSIBILITIES = [
  {
    title: 'Full-stack development',
    desc: 'Building and maintaining web apps and APIs, plus custom Shopify and WordPress stores.',
  },
  {
    title: 'AI & automation',
    desc: 'Assistants, document processing, resume analysis and business process automation.',
  },
  {
    title: 'Client solutions',
    desc: 'Requirement gathering, solution discussions, technical sales and client pitching.',
  },
  {
    title: 'Project delivery',
    desc: 'Coordinating teams and resources, resolving issues, and handling compliance and NDAs.',
  },
]

export const EDUCATION = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Sardar Patel Institute of Technology, Mumbai',
    period: 'Completed',
    desc: 'Advanced studies in software development, AI/ML and system design.',
  },
  {
    degree: 'Bachelor of Commerce (B.Com)',
    institution: 'St. Gonsalo Garcia College, Vasai',
    period: 'Completed',
    desc: 'Foundation in commerce and business principles alongside computer fundamentals.',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'New English School',
    period: 'Completed',
    desc: 'Higher secondary education, commerce stream.',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'New English School',
    period: 'Completed',
    desc: 'Secondary education with strong academic performance.',
  },
]

export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/kaustubhshinde' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/kaustubhshinde' },
  { label: 'Twitter / X', href: 'https://twitter.com/kaustubhshinde' },
]

export const CONTACT = {
  email: 'kpshinde2003@gmail.com',
  phone: '+91 98236 43294',
  phoneHref: 'tel:+919823643294',
  location: 'Vasai, Maharashtra, India',
}
