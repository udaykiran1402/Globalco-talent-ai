// Initial Job Postings Mock Data
export const INITIAL_JOBS = [
  {
    id: "job-meta-ai",
    title: "AI Intern",
    company: "Meta",
    logoText: "ME",
    location: "Hyderabad, India",
    salary: "₹30,00,000 - ₹45,00,000 / yr",
    type: "Full-Time",
    experience: "Entry (0-2 yrs)",
    postedAt: "Just now",
    featured: true,
    tags: ["Machine Learning", "Python", "AI", "Tensorflow", "LangChain", "RAG", "GenAI"],
    description: `Join Meta's AI Research lab in Hyderabad to build cutting-edge GenAI models, RAG pipelines, and multi-agent orchestration systems.`,
    responsibilities: [
      "Develop GenAI and LLM RAG retrieval pipelines",
      "Train and fine-tune CNNs, UNet, and transformer models",
      "Deploy Dockerized FastAPI microservices"
    ],
    requirements: [
      "B.Tech in Artificial Intelligence, Computer Science, or related field",
      "Experience with Python, LangChain, LangGraph, Qdrant/Pinecone",
      "Track record in competitive AI hackathons or IEEE publications"
    ],
    aiMatchScore: 96
  },
  {
    id: "job-1",
    title: "Senior Full Stack Engineer (AI Platforms)",
    company: "ScaleAI Labs",
    logoText: "SA",
    location: "Hyderabad, India (Hybrid)",
    salary: "$120,000 - $160,000 / yr",
    type: "Full-Time",
    experience: "Senior (5+ yrs)",
    postedAt: "2 hours ago",
    featured: true,
    tags: ["React", "Python", "LLMs", "LangChain", "FastAPI", "Vector DBs", "Docker"],
    description: `We are seeking a Full Stack & AI Engineer to lead the design of LLM agent interfaces and real-time vector retrieval platforms.`,
    responsibilities: [
      "Develop high-throughput REST and streaming FastAPI backend services",
      "Integrate LangChain, Qdrant vector databases, and LLM pipelines",
      "Deploy containerized microservices"
    ],
    requirements: [
      "Proficiency in Python, FastAPI, Docker, and GenAI concepts",
      "Experience with React/TypeScript or modern web frameworks",
      "Familiarity with vector search and multi-agent routing"
    ],
    aiMatchScore: 94
  },
  {
    id: "job-3",
    title: "AI Infrastructure & DevOps Engineer",
    company: "DeepPulse Analytics",
    logoText: "DP",
    location: "Bengaluru, India",
    salary: "$90,000 - $130,000 / yr",
    type: "Full-Time",
    experience: "Mid-Senior (3-5 yrs)",
    postedAt: "1 day ago",
    featured: false,
    tags: ["Docker", "Kubernetes", "GitHub Actions", "Python", "Vercel", "CI/CD", "AWS", "FastAPI"],
    description: `Build auto-scaling AI cloud infrastructure, container orchestration, and automated CI/CD deployment pipelines.`,
    responsibilities: [
      "Maintain zero-downtime CI/CD build & test workflows on GitHub Actions",
      "Deploy containerized microservices with Docker and Kubernetes",
      "Manage AWS cloud services and FastAPI backends"
    ],
    requirements: [
      "Strong Python, Bash, and Docker scripting skills",
      "Experience with GitHub Actions CI/CD and AWS",
      "Knowledge of API deployment and container scaling"
    ],
    aiMatchScore: 90
  },
  {
    id: "job-4",
    title: "Product Engineer (Next.js & Supabase)",
    company: "Aether Technologies",
    logoText: "AT",
    location: "Hyderabad, India",
    salary: "₹25,00,000 - ₹38,00,000 / yr",
    type: "Full-Time",
    experience: "Mid (2-4 yrs)",
    postedAt: "2 days ago",
    featured: false,
    tags: ["Next.js", "React", "Supabase", "GraphQL", "TailwindCSS", "Python", "REST APIs"],
    description: `Build rapid customer-facing developer tools and API integration features.`,
    responsibilities: [
      "Ship high-impact features end-to-end using Next.js and Supabase",
      "Integrate Python REST APIs and backend microservices"
    ],
    requirements: [
      "Experience with web engineering, APIs, and database design",
      "Track record of shipping products independently"
    ],
    aiMatchScore: 78
  },
  {
    id: "job-2",
    title: "Lead Frontend Architect",
    company: "Nexus Cloud Systems",
    logoText: "NC",
    location: "Remote (India)",
    salary: "₹35,00,000 - ₹50,00,000 / yr",
    type: "Remote",
    experience: "Lead (7+ yrs)",
    postedAt: "5 hours ago",
    featured: true,
    tags: ["React", "TailwindCSS", "Next.js", "System Design", "WCAG"],
    description: `Nexus is hiring a Lead Frontend Architect to establish global UI standards across our cloud monitoring suite.`,
    responsibilities: [
      "Drive component library design tokens and accessibility",
      "Establish CI/CD frontend test automation strategies"
    ],
    requirements: [
      "Proven track record building enterprise SaaS frontends at scale",
      "Deep understanding of modern CSS and state management"
    ],
    aiMatchScore: 54
  },
  {
    id: "job-fresher-1",
    title: "Fresher Software Engineer",
    company: "TCS Digital",
    logoText: "TD",
    location: "Mumbai, India",
    salary: "₹4,50,000 - ₹7,00,000 / yr",
    type: "Full-Time",
    experience: "Entry (0-1 yrs)",
    postedAt: "10 mins ago",
    featured: false,
    tags: ["Java", "Spring Boot", "SQL", "REST APIs", "Git"],
    description: `Build scalable backend services and support enterprise product releases for a fast-growing digital platform team.`,
    responsibilities: [
      "Develop REST APIs and database workflows",
      "Collaborate with senior engineers on bug fixes and feature delivery"
    ],
    requirements: [
      "Bachelor's degree in Computer Science or equivalent",
      "Basic Java, Spring Boot, and SQL knowledge"
    ],
    aiMatchScore: 82
  },
  {
    id: "job-fresher-2",
    title: "Associate Data Engineer",
    company: "Infosys",
    logoText: "IF",
    location: "Pune, India",
    salary: "₹5,00,000 - ₹8,00,000 / yr",
    type: "Full-Time",
    experience: "Entry (0-2 yrs)",
    postedAt: "25 mins ago",
    featured: false,
    tags: ["Python", "SQL", "ETL", "Data Warehousing", "Excel"],
    description: `Support data pipelines, reporting workflows, and data quality checks for analytics deliverables.`,
    responsibilities: [
      "Build ETL pipelines and perform data validation",
      "Maintain reports and support analytics teams"
    ],
    requirements: [
      "Good grasp of Python and SQL",
      "Analytical thinking and attention to detail"
    ],
    aiMatchScore: 80
  },
  {
    id: "job-fresher-3",
    title: "QA Engineer Intern",
    company: "Zoho",
    logoText: "ZH",
    location: "Chennai, India",
    salary: "₹3,50,000 - ₹5,50,000 / yr",
    type: "Internship",
    experience: "Entry (0-1 yrs)",
    postedAt: "1 hour ago",
    featured: false,
    tags: ["Testing", "Selenium", "Manual Testing", "Jira", "Bug Tracking"],
    description: `Join Zoho's quality engineering team to test web applications and document issues for product improvement.`,
    responsibilities: [
      "Create and execute test cases",
      "Log and track defects using Jira"
    ],
    requirements: [
      "Basic familiarity with QA processes and test case writing",
      "Strong attention to detail"
    ],
    aiMatchScore: 77
  },
  {
    id: "job-fresher-4",
    title: "Frontend Developer Trainee",
    company: "Wipro",
    logoText: "WP",
    location: "Bengaluru, India",
    salary: "₹4,00,000 - ₹6,50,000 / yr",
    type: "Full-Time",
    experience: "Entry (0-2 yrs)",
    postedAt: "2 hours ago",
    featured: false,
    tags: ["HTML", "CSS", "JavaScript", "React", "Git"],
    description: `Learn modern frontend development practices while contributing to responsive web features and UI improvements.`,
    responsibilities: [
      "Develop UI components with HTML, CSS, and JavaScript",
      "Work closely with senior developers on responsive web pages"
    ],
    requirements: [
      "Exposure to React and web fundamentals",
      "Good communication and eagerness to learn"
    ],
    aiMatchScore: 79
  },
  {
    id: "job-java-1",
    title: "Java Backend Developer",
    company: "Oracle India",
    logoText: "OI",
    location: "Bengaluru, India",
    salary: "₹12,00,000 - ₹22,00,000 / yr",
    type: "Full-Time",
    experience: "Mid (2-4 yrs)",
    postedAt: "3 hours ago",
    featured: false,
    tags: ["Java", "Spring Boot", "Microservices", "SQL", "REST APIs"],
    description: `Design and build enterprise-grade backend services for global SaaS platforms.`,
    responsibilities: [
      "Build scalable Java services",
      "Integrate databases and APIs"
    ],
    requirements: [
      "Strong Java and Spring Boot experience",
      "Understanding of REST APIs and SQL"
    ],
    aiMatchScore: 84
  },
  {
    id: "job-python-1",
    title: "Python Developer",
    company: "PayU",
    logoText: "PU",
    location: "Pune, India",
    salary: "₹9,00,000 - ₹16,00,000 / yr",
    type: "Full-Time",
    experience: "Mid (2-4 yrs)",
    postedAt: "4 hours ago",
    featured: false,
    tags: ["Python", "Django", "Flask", "SQL", "APIs"],
    description: `Build API-led products and automation workflows for digital payments and analytics products.`,
    responsibilities: [
      "Develop backend services with Python",
      "Support integrations and data pipelines"
    ],
    requirements: [
      "Strong Python development skills",
      "Experience with databases and APIs"
    ],
    aiMatchScore: 81
  },
  {
    id: "job-devops-1",
    title: "DevOps Engineer",
    company: "Cisco",
    logoText: "CI",
    location: "Gurugram, India",
    salary: "₹14,00,000 - ₹24,00,000 / yr",
    type: "Full-Time",
    experience: "Mid (2-5 yrs)",
    postedAt: "5 hours ago",
    featured: false,
    tags: ["DevOps", "Docker", "Kubernetes", "CI/CD", "AWS"],
    description: `Accelerate deployment workflows and infrastructure reliability for cloud-native applications.`,
    responsibilities: [
      "Maintain CI/CD pipelines",
      "Deploy containerized services and monitor health"
    ],
    requirements: [
      "Good knowledge of Docker, Kubernetes, and CI/CD",
      "Exposure to cloud deployment platforms"
    ],
    aiMatchScore: 83
  },
  {
    id: "job-aws-1",
    title: "AWS Cloud Engineer",
    company: "Amazon Web Services",
    logoText: "AW",
    location: "Hyderabad, India",
    salary: "₹15,00,000 - ₹26,00,000 / yr",
    type: "Full-Time",
    experience: "Mid (2-5 yrs)",
    postedAt: "6 hours ago",
    featured: false,
    tags: ["AWS", "Cloud Computing", "Linux", "Docker", "Terraform"],
    description: `Manage and optimize AWS-based infrastructure for enterprise workloads and automation.`,
    responsibilities: [
      "Deploy infrastructure on AWS",
      "Support monitoring, networking, and reliability"
    ],
    requirements: [
      "Hands-on AWS experience",
      "Ability to automate using infrastructure tools"
    ],
    aiMatchScore: 78
  },
  {
    id: "job-qa-1",
    title: "QA Automation Engineer",
    company: "Freshworks",
    logoText: "FW",
    location: "Chennai, India",
    salary: "₹8,00,000 - ₹14,00,000 / yr",
    type: "Full-Time",
    experience: "Mid (2-4 yrs)",
    postedAt: "7 hours ago",
    featured: false,
    tags: ["Testing", "Selenium", "Automation", "Jira", "Python"],
    description: `Build automation frameworks and ensure reliable release cycles across web products.`,
    responsibilities: [
      "Write automated tests",
      "Track defects and improve test coverage"
    ],
    requirements: [
      "Good QA skills and scripting knowledge",
      "Experience with Selenium or similar tools"
    ],
    aiMatchScore: 74
  },
  {
    id: "job-ui-1",
    title: "React UI Engineer",
    company: "ThoughtWorks",
    logoText: "TW",
    location: "Remote (India)",
    salary: "₹10,00,000 - ₹18,00,000 / yr",
    type: "Remote",
    experience: "Mid (2-4 yrs)",
    postedAt: "8 hours ago",
    featured: false,
    tags: ["React", "TypeScript", "UI Design", "CSS", "Redux"],
    description: `Create modern, polished frontends and reusable component systems for client experiences.`,
    responsibilities: [
      "Build frontend components with React and TypeScript",
      "Ensure design consistency and accessibility"
    ],
    requirements: [
      "Strong React and TypeScript fundamentals",
      "Excellent frontend problem solving"
    ],
    aiMatchScore: 80
  },
  {
    id: "job-data-1",
    title: "Data Analyst",
    company: "Accenture",
    logoText: "AC",
    location: "Mumbai, India",
    salary: "₹6,00,000 - ₹10,00,000 / yr",
    type: "Full-Time",
    experience: "Entry (0-2 yrs)",
    postedAt: "9 hours ago",
    featured: false,
    tags: ["Python", "SQL", "Excel", "Analytics", "Tableau"],
    description: `Analyze data trends and prepare actionable insights for business and product teams.`,
    responsibilities: [
      "Create dashboards and reports",
      "Perform detailed data analysis"
    ],
    requirements: [
      "Solid SQL and data analysis skills",
      "Exposure to BI tools is a plus"
    ],
    aiMatchScore: 76
  },
  {
    id: "job-mobile-1",
    title: "Mobile App Developer",
    company: "Flipkart",
    logoText: "FK",
    location: "Bengaluru, India",
    salary: "₹11,00,000 - ₹19,00,000 / yr",
    type: "Full-Time",
    experience: "Mid (2-4 yrs)",
    postedAt: "10 hours ago",
    featured: false,
    tags: ["React Native", "JavaScript", "Mobile", "API Integration", "UI"],
    description: `Build performant mobile experiences for customer-facing commerce applications.`,
    responsibilities: [
      "Implement mobile features and integrations",
      "Work on UI polish across devices"
    ],
    requirements: [
      "Experience building mobile apps",
      "Strong JavaScript and API integration skills"
    ],
    aiMatchScore: 72
  },
  {
    id: "job-sre-1",
    title: "Site Reliability Engineer",
    company: "Microsoft",
    logoText: "MS",
    location: "Hyderabad, India",
    salary: "₹18,00,000 - ₹30,00,000 / yr",
    type: "Full-Time",
    experience: "Senior (5+ yrs)",
    postedAt: "12 hours ago",
    featured: false,
    tags: ["SRE", "Linux", "Monitoring", "Kubernetes", "Cloud"],
    description: `Improve system reliability, observability, and incident response for critical services.`,
    responsibilities: [
      "Support uptime and performance",
      "Automate incident response workflows"
    ],
    requirements: [
      "Strong Linux and cloud operations experience",
      "Knowledge of monitoring and reliability practices"
    ],
    aiMatchScore: 69
  },
  {
    id: "job-ml-1",
    title: "Machine Learning Engineer",
    company: "Intel",
    logoText: "IN",
    location: "Bengaluru, India",
    salary: "₹16,00,000 - ₹28,00,000 / yr",
    type: "Full-Time",
    experience: "Mid (2-5 yrs)",
    postedAt: "13 hours ago",
    featured: false,
    tags: ["Machine Learning", "Python", "PyTorch", "TensorFlow", "MLOps"],
    description: `Ship experiment pipelines and ML services for predictive intelligence products.`,
    responsibilities: [
      "Train and evaluate ML models",
      "Deploy reliable inference pipelines"
    ],
    requirements: [
      "Strong ML fundamentals and Python experience",
      "Experience with PyTorch or TensorFlow"
    ],
    aiMatchScore: 77
  }
];

export const getRoleMatchRecommendations = (resumeText, jobs = [], limit = jobs.length) => {
  if (!resumeText || typeof resumeText !== 'string' || !resumeText.trim()) return [];

  return jobs
    .map(job => ({
      ...job,
      computedMatchScore: calculateAiMatchScore(resumeText, job.tags || [], job.title || "")
    }))
    .sort((a, b) => b.computedMatchScore - a.computedMatchScore)
    .slice(0, limit);
};

export const INITIAL_APPLICANTS = [
  {
    id: "app-1",
    candidateName: "Varshith Gaddam",
    email: "varshithg2004@gmail.com",
    appliedJobTitle: "AI Intern",
    matchScore: 96,
    status: "Shortlisted",
    skills: ["GenAI", "LLMs", "LangGraph", "Python", "FastAPI", "Vector DBs", "Docker"],
    resumeSummary: "AI/ML Engineer with 20+ end-to-end AI projects, IEEE publication, hackathon winner, and expertise in RAG & LangGraph pipelines."
  }
];

// High-precision AI Match Scorer for Resume Evaluation
export const calculateAiMatchScore = (resumeText, jobTags = [], jobTitle = "") => {
  if (!resumeText || typeof resumeText !== 'string' || !resumeText.trim()) return 70;

  const textLower = resumeText.toLowerCase();
  const titleLower = jobTitle.toLowerCase();

  const hasInternship = textLower.includes('intern') || textLower.includes('trainee') || textLower.includes('fresher') || textLower.includes('graduate');
  const hasStrongSeniorSignals = /\b(lead|senior|architect|principal|manager|director)\b/.test(titleLower);
  const hasEntryLevelTitle = /\b(intern|fresher|trainee|associate|junior)\b/.test(titleLower);

  let matches = 0;
  let totalTags = jobTags.length;

  jobTags.forEach(tag => {
    const tagLower = tag.toLowerCase().trim();
    const tagMatch =
      textLower.includes(tagLower) ||
      (tagLower === "ai" && (textLower.includes("ai/ml") || textLower.includes("genai") || textLower.includes("artificial intelligence"))) ||
      (tagLower === "machine learning" && (textLower.includes("ml") || textLower.includes("scikit") || textLower.includes("cnns"))) ||
      (tagLower === "tensorflow" && (textLower.includes("pytorch") || textLower.includes("scikit") || textLower.includes("opencv"))) ||
      (tagLower === "llms" && (textLower.includes("langchain") || textLower.includes("langgraph") || textLower.includes("rag"))) ||
      (tagLower === "vector dbs" && (textLower.includes("qdrant") || textLower.includes("pinecone") || textLower.includes("faiss"))) ||
      (tagLower === "ci/cd" && (textLower.includes("github actions") || textLower.includes("docker"))) ||
      (tagLower === "vercel" && (textLower.includes("gcp") || textLower.includes("aws"))) ||
      (tagLower === "sql" && textLower.includes("database"));

    if (tagMatch) matches++;
  });

  const ratio = totalTags > 0 ? matches / totalTags : 0.5;

  let titleBonus = 0;
  if (titleLower.includes("ai") && (textLower.includes("ai/ml") || textLower.includes("genai") || textLower.includes("langgraph"))) {
    titleBonus += 12;
  }
  if (titleLower.includes("intern") && textLower.includes("intern")) {
    titleBonus += 8;
  }
  if (titleLower.includes("devops") && (textLower.includes("docker") || textLower.includes("ci/cd"))) {
    titleBonus += 10;
  }
  if (hasEntryLevelTitle && hasInternship) {
    titleBonus += 6;
  }

  let penalty = 0;
  if (hasStrongSeniorSignals && hasInternship && !textLower.includes('lead') && !textLower.includes('senior') && !textLower.includes('architect')) {
    penalty += 24;
  }
  if (hasStrongSeniorSignals && ratio < 0.55) {
    penalty += 12;
  }
  if (hasStrongSeniorSignals && !textLower.includes('react') && !textLower.includes('python') && !textLower.includes('docker') && !textLower.includes('aws') && !textLower.includes('fastapi')) {
    penalty += 8;
  }

  const baseScore = Math.round(35 + (ratio * 50) + titleBonus - penalty);

  if (hasStrongSeniorSignals && (hasInternship || /b\.tech|btech|graduate|fresher|internship|trainee/.test(textLower))) {
    return Math.min(68, Math.max(48, Math.round(28 + (ratio * 30) + titleBonus - penalty)));
  }

  return Math.min(98, Math.max(48, baseScore));
};
