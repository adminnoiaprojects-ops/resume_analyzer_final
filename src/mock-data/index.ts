export const atsScores = {
  score: 82,
  keywordMatch: 76,
  formatting: 91,
  readability: 84,
  experience: 78,
  skills: 85,
}

export const categoryScores = [
  { name: 'Formatting', score: 91, color: '#ffffff' },
  { name: 'Keywords', score: 76, color: 'rgba(255,255,255,0.8)' },
  { name: 'Experience', score: 78, color: 'rgba(255,255,255,0.7)' },
  { name: 'Skills', score: 85, color: 'rgba(255,255,255,0.9)' },
  { name: 'Readability', score: 84, color: 'rgba(255,255,255,0.75)' },
]

export const skillMatches = [
  { name: 'JavaScript', match: 92 },
  { name: 'React', match: 88 },
  { name: 'Communication', match: 75 },
  { name: 'Leadership', match: 68 },
  { name: 'TypeScript', match: 85 },
  { name: 'Node.js', match: 72 },
]

export const strengths = [
  'Strong technical skills section with relevant frameworks',
  'Clean, professional formatting that ATS systems parse well',
  'Relevant work experience aligned with target roles',
  'Good use of action verbs throughout bullet points',
]

export const weaknesses = [
  'Add measurable achievements with quantifiable metrics',
  'Improve keyword density for target job descriptions',
  'Shorten professional summary to 2-3 impactful lines',
  'Include more industry-specific terminology',
]

export const aiSuggestions = [
  {
    id: '1',
    title: 'Quantify Your Impact',
    content:
      'Replace vague statements like "improved performance" with specific metrics. Example: "Reduced page load time by 40%, increasing user engagement by 25%."',
    priority: 'high' as const,
  },
  {
    id: '2',
    title: 'Strengthen Action Verbs',
    content:
      'Begin bullet points with powerful verbs: Architected, Orchestrated, Spearheaded, Optimized. Avoid passive language like "was responsible for."',
    priority: 'medium' as const,
  },
  {
    id: '3',
    title: 'Keyword Optimization',
    content:
      'Include these missing keywords from your target role: "Agile methodology", "CI/CD pipelines", "microservices architecture", "cloud infrastructure".',
    priority: 'high' as const,
  },
  {
    id: '4',
    title: 'Tailor Your Summary',
    content:
      'Your summary should mirror the job description. Lead with your strongest qualification and include 2-3 key skills the employer is seeking.',
    priority: 'medium' as const,
  },
]

export const matchedKeywords = [
  'JavaScript',
  'React',
  'TypeScript',
  'Node.js',
  'Git',
  'Agile',
  'REST API',
  'SQL',
  'Problem Solving',
  'Team Collaboration',
]

export const missingKeywords = [
  'AWS',
  'Docker',
  'Kubernetes',
  'CI/CD',
  'GraphQL',
  'Microservices',
  'System Design',
  'Redis',
]

export const recruiterFeedback = {
  firstImpression: 'Professional and well-structured. Would pass initial ATS screening.',
  strengths: 'Technical skills are clearly highlighted. Experience section tells a coherent story.',
  concerns: 'Summary could be more targeted. Missing cloud/infrastructure keywords for senior roles.',
  verdict: 'Strong candidate — recommend for technical interview with minor resume tweaks.',
}

export const resumeHistory = [
  {
    id: '1',
    name: 'Software Engineer Resume.pdf',
    date: '2026-05-28',
    score: 82,
    status: 'completed' as const,
  },
  {
    id: '2',
    name: 'Frontend Developer CV.docx',
    date: '2026-05-15',
    score: 76,
    status: 'completed' as const,
  },
  {
    id: '3',
    name: 'Full Stack Resume.pdf',
    date: '2026-04-22',
    score: 88,
    status: 'completed' as const,
  },
  {
    id: '4',
    name: 'Internship Application.pdf',
    date: '2026-04-10',
    score: 71,
    status: 'completed' as const,
  },
]

export const dashboardStats = [
  { label: 'ATS Score', value: '82', change: '+5', icon: 'target' },
  { label: 'Resume Views', value: '247', change: '+12', icon: 'eye' },
  { label: 'Optimization', value: '78%', change: '+8%', icon: 'zap' },
  { label: 'Skill Coverage', value: '85%', change: '+3%', icon: 'layers' },
]

export const testimonials = [
  {
    quote: 'ResumeFlow helped me land 3 interviews in one week. The ATS insights are incredibly accurate.',
    author: 'Sarah Chen',
    role: 'Software Engineer',
  },
  {
    quote: 'Finally, a resume tool that actually understands what recruiters look for. Game changer.',
    author: 'Marcus Johnson',
    role: 'Product Manager',
  },
  {
    quote: 'The AI suggestions transformed my resume from good to exceptional. Highly recommend.',
    author: 'Priya Sharma',
    role: 'Data Analyst',
  },
]

export const loadingSteps = [
  'Parsing Resume',
  'Extracting Skills',
  'Running ATS Analysis',
  'Generating Suggestions',
  'Finalizing Report',
]

export const resumePreview = {
  name: 'Alex Morgan',
  title: 'Senior Software Engineer',
  summary:
    'Results-driven software engineer with 5+ years of experience building scalable web applications. Passionate about clean code, user experience, and mentoring junior developers.',
  experience: [
    {
      company: 'TechCorp Inc.',
      role: 'Senior Software Engineer',
      period: '2022 — Present',
      bullets: [
        'Led development of customer-facing dashboard serving 50K+ daily users',
        'Architected microservices migration reducing deployment time by 60%',
        'Mentored team of 4 junior developers on React best practices',
      ],
    },
    {
      company: 'StartupXYZ',
      role: 'Full Stack Developer',
      period: '2020 — 2022',
      bullets: [
        'Built RESTful APIs handling 1M+ requests daily',
        'Implemented CI/CD pipeline reducing release cycles from weeks to days',
      ],
    },
  ],
  skills: ['JavaScript', 'React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'PostgreSQL'],
}

export const premiumFeatures = [
  'Unlimited resume analyses',
  'Advanced ATS scoring with industry benchmarks',
  'AI rewrite assistant for every section',
  'Premium resume templates library',
  'Priority support & early access to new features',
]
