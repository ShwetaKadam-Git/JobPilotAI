export interface Job {
  id: string
  title: string
  company: string
  location: string
  country: string
  salary: string
  match: number
  skills: string[]
  remote: "Remote" | "Hybrid" | "Onsite"
  germanLevel: "B1" | "B2" | "C1" | "None"
  postedAt: string
  description: string
  requirements: string[]
  niceToHave: string[]
  visaSponsorship: boolean
}

export const mockJobs: Job[] = [
  {
    id: "1",
    title: "Senior Frontend Developer",
    company: "TechCorp GmbH",
    location: "Berlin",
    country: "Germany",
    salary: "€70,000 - €90,000",
    match: 94,
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
    remote: "Hybrid",
    germanLevel: "B2",
    postedAt: "2 days ago",
    description: "We are looking for a Senior Frontend Developer to join our growing team in Berlin.",
    requirements: [
      "5+ years of experience with React",
      "Strong TypeScript skills",
      "Experience with Next.js and SSR",
      "German B2 level",
      "EU work permit",
    ],
    niceToHave: [
      "Experience with GraphQL",
      "Knowledge of testing frameworks",
      "Previous startup experience",
    ],
    visaSponsorship: true,
  },
  {
    id: "2",
    title: "React Engineer",
    company: "StartupX",
    location: "Munich",
    country: "Germany",
    salary: "€60,000 - €80,000",
    match: 88,
    skills: ["React", "JavaScript", "Node.js", "AWS"],
    remote: "Remote",
    germanLevel: "None",
    postedAt: "1 week ago",
    description: "Join our international team as a React Engineer.",
    requirements: [
      "3+ years of React experience",
      "JavaScript/TypeScript proficiency",
      "RESTful API experience",
      "English fluency",
    ],
    niceToHave: [
      "Healthcare domain knowledge",
      "Experience with CI/CD",
      "German language skills",
    ],
    visaSponsorship: true,
  },
  {
    id: "3",
    title: "Full Stack Developer",
    company: "InnovateTech AG",
    location: "Hamburg",
    country: "Germany",
    salary: "€65,000 - €85,000",
    match: 85,
    skills: ["React", "Node.js", "PostgreSQL", "Docker"],
    remote: "Onsite",
    germanLevel: "C1",
    postedAt: "3 days ago",
    description: "We need a Full Stack Developer to help us build our logistics platform.",
    requirements: [
      "4+ years of full stack experience",
      "React and Node.js expertise",
      "Database design skills",
      "German C1 level required",
    ],
    niceToHave: [
      "Logistics industry experience",
      "Kubernetes knowledge",
      "Team leadership experience",
    ],
    visaSponsorship: false,
  },
  {
    id: "4",
    title: "Frontend Developer",
    company: "FinTech Solutions",
    location: "Frankfurt",
    country: "Germany",
    salary: "€55,000 - €70,000",
    match: 82,
    skills: ["Vue.js", "TypeScript", "CSS", "Jest"],
    remote: "Hybrid",
    germanLevel: "B1",
    postedAt: "5 days ago",
    description: "Join our FinTech team to build secure banking applications.",
    requirements: [
      "3+ years of Vue.js experience",
      "Strong CSS/SCSS skills",
      "Testing experience",
      "German B1 minimum",
    ],
    niceToHave: [
      "Financial industry knowledge",
      "Security certifications",
      "React experience",
    ],
    visaSponsorship: true,
  },
  {
    id: "5",
    title: "Lead Software Engineer",
    company: "AutoTech Deutschland",
    location: "Stuttgart",
    country: "Germany",
    salary: "€90,000 - €120,000",
    match: 78,
    skills: ["React", "Python", "Machine Learning", "AWS"],
    remote: "Hybrid",
    germanLevel: "B2",
    postedAt: "1 day ago",
    description: "Lead our frontend team in developing automotive software solutions.",
    requirements: [
      "7+ years of software engineering",
      "3+ years in leadership roles",
      "React and Python expertise",
      "German B2 level",
    ],
    niceToHave: [
      "Automotive industry experience",
      "ML/AI background",
      "Agile/Scrum certification",
    ],
    visaSponsorship: true,
  },
]

export const countries = [
  { value: "germany", label: "Germany", flag: "🇩🇪" },
  { value: "austria", label: "Austria", flag: "🇦🇹" },
  { value: "switzerland", label: "Switzerland", flag: "🇨🇭" },
  { value: "netherlands", label: "Netherlands", flag: "🇳🇱" },
  { value: "uk", label: "United Kingdom", flag: "🇬🇧" },
]

export const experienceLevels = [
  { value: "junior", label: "Junior (0-2 years)" },
  { value: "mid", label: "Mid-Level (3-5 years)" },
  { value: "senior", label: "Senior (5+ years)" },
  { value: "lead", label: "Lead/Principal" },
]

export const remoteOptions = [
  { value: "remote", label: "Remote" },
  { value: "hybrid", label: "Hybrid" },
  { value: "onsite", label: "Onsite" },
]

export const germanLevels = [
  { value: "none", label: "No German Required" },
  { value: "b1", label: "B1 - Intermediate" },
  { value: "b2", label: "B2 - Upper Intermediate" },
  { value: "c1", label: "C1 - Advanced" },
]
