export interface Project {
  id: string;
  name: string;
  subtitle: string;
  category: 'All' | 'AI & Agents' | 'Full-Stack' | 'Distributed Systems';
  description: string;
  technologies: string[];
  keyFeatures: string[];
  performanceAchievement: string;
  github: string;
  liveDemo?: string;
  featured: boolean;
}

export interface Experience {
  id: string;
  organization: string;
  role: string;
  employmentType: string;
  duration: string;
  location: string;
  description: string;
  achievements: string[];
  skills: string[];
  badge: string;
}

export interface Certification {
  id: string;
  title: string;
  organization: string;
  issueDate: string;
  badge: string;
  type: string;
  iconType: 'cloud' | 'security' | 'code' | 'trophy';
  description: string;
  verificationUrl?: string;
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  badge: string;
  type: string;
  description: string;
  link?: string;
  iconType: 'terminal' | 'trophy' | 'award' | 'zap';
}

export const personalData = {
  name: "Anup Tiwari",
  initials: "AT",
  primaryTitle: "Full Stack Developer",
  shortTitle: "Full Stack Developer",
  tagline: "Building scalable distributed web applications, real-time architectures, and modern web platforms.",
  location: "Ghaziabad, Uttar Pradesh, India",
  email: "anuptiwari7022@gmail.com",
  github: "https://github.com/anuptiwari7033",
  codeforces: "https://codeforces.com/profile/at241707",
  leetcode: "https://leetcode.com/u/anuptiwari/",
  linkedin: "https://www.linkedin.com/in/anup-tiwari-106835305",
  resumePdfUrl: "#resume-modal",

  about: {
    heading: "About Me",
    paragraph: "I'm a Computer Science engineering undergraduate at KIET focused on building full-stack web applications with React, Node.js and MongoDB. My main project, Forever Minutes, is a quick-commerce platform with live order tracking over WebSockets across customer, store, rider and admin apps.",
    highlights: [
      "Specialized in full-stack architecture (React, Node.js, Express, MongoDB) & microservices.",
      "Contributor to a team-built multi-agent AI platform using LangGraph and LangChain.",
      "Solved 300+ LeetCode problems, mostly in C++, plus SQL.",
      "Competitive programmer on Codeforces with a focus on graph theory and algorithmic optimization."
    ]
  },

  education: {
    institution: "KIET Group of Institutions / KIET Deemed-to-be University",
    degree: "Bachelor of Technology (B.Tech) in Computer Science and Engineering",
    duration: "2023–2027",
    location: "Ghaziabad, Uttar Pradesh, India",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (OOP)",
      "Database Management Systems (DBMS)",
      "Operating Systems",
      "Computer Networks",
      "Microservices Architecture"
    ]
  }
};

export const projectsData: Project[] = [
  {
    id: "cortex-ai",
    name: "Ajentra AI (formerly CortexAI)",
    subtitle: "Multi-Agent AI Platform (team project)",
    category: "AI & Agents",
    description: "A team project with Aryan Sharma and Ashish Tiwari. I worked on the frontend and backend services. It routes each request to specialised AI agents for chat, web search, coding, PDF questions and image analysis.",
    technologies: ["LangGraph", "Node.js", "React.js", "Microservices", "JavaScript", "Tailwind CSS", "LLM APIs"],
    keyFeatures: [
      "Specialized multi-agent architecture with dynamic task decomposition and context routing.",
      "Adaptive orchestration graph built on LangGraph for stateful cyclical execution.",
      "Shared working memory that passes each agent only the context its task depends on.",
      "PDF question answering and image analysis agents.",
      "Separate gateway, auth, chat, agent and billing services."
    ],
    performanceAchievement: "Complex requests are split into a dependency graph of smaller tasks, each given to the cheapest capable agent.",
    github: "https://github.com/anuptiwari7033/Cortex_AI",
    featured: true
  },
  {
    id: "forever-minutes",
    name: "Forever Minutes",
    subtitle: "Real-Time Delivery & Quick-Commerce Platform",
    category: "Distributed Systems",
    description: "An online store extended with a quick-commerce module. Four React apps for customers, admins, stores and riders share one Node.js backend.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO", "Leaflet", "Stripe", "Docker"],
    keyFeatures: [
      "Separate apps and logins for customers, admins, stores and riders.",
      "Live rider location and order status updates over Socket.IO.",
      "Nearby store search and nearest-rider matching by distance, shown on Leaflet maps.",
      "Per-store order queue that offers each order to one rider at a time and recovers waiting orders after a restart.",
      "Docker Compose setup for the backend and MongoDB."
    ],
    performanceAchievement: "An atomic database update makes sure one order is never offered to two riders at once.",
    github: "https://github.com/anuptiwari7033/Forever",
    featured: true
  },
  {
    id: "job-portal",
    name: "Job Portal",
    subtitle: "Full-Stack Recruitment & Career Platform",
    category: "Full-Stack",
    description: "A job board where students apply for jobs and recruiters manage companies, postings and applicants.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Redux Toolkit", "JavaScript", "Tailwind CSS"],
    keyFeatures: [
      "Separate student and recruiter roles, with resume upload and applicant review.",
      "Job search and filters backed by Redux Toolkit state.",
      "JWT login in an HttpOnly cookie, hashed passwords, and ownership checks on recruiter actions.",
      "Application status (pending, accepted, rejected) visible to the applicant."
    ],
    performanceAchievement: "Recruiters can only view and update applications for jobs they posted.",
    github: "https://github.com/anuptiwari7033/new_jobportal",
    liveDemo: "https://new-jobportal.vercel.app",
    featured: true
  }
];

export const skillsData = {
  languages: {
    title: "Programming Languages",
    skills: ["C", "C++", "JavaScript (ES6+)", "SQL"]
  },
  frontend: {
    title: "Frontend Engineering",
    skills: ["React.js", "Tailwind CSS", "Redux Toolkit", "HTML5", "CSS3", "Bootstrap"]
  },
  backend: {
    title: "Backend & Systems",
    skills: ["Node.js", "Express.js", "RESTful APIs", "Socket.IO", "Microservices"]
  },
  ai: {
    title: "AI & Agent Development",
    skills: ["LangGraph", "Multi-Agent Orchestration", "LLM Integration", "Token Optimization"]
  },
  databases: {
    title: "Databases & Storage",
    skills: ["MongoDB", "MySQL"]
  },
  tools: {
    title: "Tools & DevOps",
    skills: ["Git", "GitHub", "Docker", "Postman", "VS Code"]
  },
  core: {
    title: "Core Computer Science",
    skills: ["Data Structures & Algorithms", "Object-Oriented Programming (OOP)", "DBMS", "Operating Systems", "Computer Networks"]
  }
};

export const experienceData: Experience[] = [
  {
    id: "mlsa-kiet",
    organization: "Microsoft Learn Student Ambassadors (MLSA) – KIET",
    role: "Microsoft Learn Student Ambassador",
    employmentType: "Student Leadership / Community",
    duration: "Aug 2024 – Present",
    location: "KIET Group of Institutions, Ghaziabad",
    description: "Active contributor and ambassador within the campus technical community, mentoring peers, collaborating on modern full-stack development, and exploring agentic AI tools.",
    achievements: [
      "Engaged in technology-focused learning, hackathons, and development activities across modern software frameworks.",
      "Built production-ready projects in full-stack web technologies and researched autonomous AI agent orchestration.",
      "Fostered collaborative team culture, participating in code reviews, technical workshops, and GitHub sprint workflows.",
      "Strengthened practical expertise in distributed APIs, responsive UI engineering, and real-time architectures."
    ],
    skills: ["JavaScript", "React.js", "Node.js", "LangGraph", "Team Collaboration", "Problem-Solving", "Git"],
    badge: "Student Ambassador"
  }
];

export const certificationsData: Certification[] = [
  {
    id: "aws-cert",
    title: "AWS Certified Cloud Practitioner",
    organization: "Amazon Web Services (AWS)",
    issueDate: "Verified Credential",
    badge: "Cloud Certified",
    type: "Cloud Computing & Infrastructure",
    iconType: "cloud",
    description: "Foundational knowledge of AWS cloud concepts, core services, security, and billing."
  },
  {
    id: "palo-alto-cert",
    title: "Cybersecurity Foundation",
    organization: "Palo Alto Networks",
    issueDate: "Verified Credential",
    badge: "Security Certified",
    type: "Cybersecurity & Network Security",
    iconType: "security",
    description: "Foundational cybersecurity course from the Palo Alto Networks Cybersecurity Academy."
  }
];

export const achievementsData: Achievement[] = [
  {
    id: "leetcode-300",
    title: "300+ LeetCode Problems Solved",
    organization: "LeetCode",
    badge: "300+ Solved",
    type: "Data Structures & Algorithms",
    iconType: "terminal",
    description: "Solved 300+ problems, mostly in C++ with some SQL, covering Dynamic Programming, Graph Theory, Trees, Recursion, Two Pointers, and Greedy heuristics.",
    link: "https://leetcode.com/u/anuptiwari/"
  },
  {
    id: "hackwithinfy",
    title: "HackWithInfy — Round 2 Qualifier",
    organization: "Infosys",
    badge: "Round 2 Qualified",
    type: "National Competitive Coding",
    iconType: "trophy",
    description: "Successfully cleared the rigorous Round 1 of Infosys HackWithInfy, competing among thousands of engineering students across India to qualify for Round 2."
  },
  {
    id: "codeforces-cp",
    title: "Codeforces Competitive Programmer",
    organization: "Codeforces",
    badge: "Active Contender",
    type: "Competitive Programming",
    iconType: "zap",
    description: "Active problem solver participating in contest rounds on Codeforces (`at241707`), sharpening time complexity analysis and memory optimization.",
    link: "https://codeforces.com/profile/at241707"
  }
];
