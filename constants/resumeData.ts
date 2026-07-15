export interface Job {
  role: string;
  company: string;
  location: string;
  duration: string;
  responsibilities: string[];
}

export interface Project {
  title: string;
  subtitle: string;
  url: string;
  techStack: string[];
  details: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ResumeData {
  personalInfo: {
    name: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    summary: string;
    languages: string[];
  };
  skills: SkillCategory[];
  experience: Job[];
  projects: Project[];
  education: {
    degree: string;
    institution: string;
    location: string;
    duration: string;
  };
}

export const resumeData: ResumeData = {
  personalInfo: {
    name: "Qamar Abbas",
    title: "Senior Full-Stack Engineer · AI-Assisted Workflow Architect · Node.js · React.js · NestJS · n8n · CrewAI · AI Integrations · 7+ Years",
    email: "qamarabbaskhan107@gmail.com",
    phone: "+92 3091488445",
    location: "Lahore, Pakistan",
    linkedin: "https://www.linkedin.com/in/hamza-sajjad-full-stack-developer/",
    summary: "Senior Full-Stack Engineer and AI Workflow Specialist with 7+ years shipping end-to-end web applications and AI-assisted automation pipelines. Expert across React.js, Next.js, Node.js, NestJS, and TypeScript integrating LLM workflows (OpenAI GPT4, Deepgram), automation engines (n8n, CrewAI), and media processing tools (FFmpeg, Playwright) into full-stack products that replace manual operations with self-running intelligent pipelines. Built production systems for real-time communication, AI powered video editing, multimedia content generation, and CRM automation each pairing a polished React.js frontend with a robust Node.js or NestJS backend. Experienced deploying on AWS (ECS, ECR, EC2, S3, Lambda) with CI/CD automation and Docker containerization. A full-stack engineer who thinks in workflows, ships across the entire product surface, and makes AI integrations feel invisible to end users.",
    languages: ["English (Professional)", "Urdu (Native)"]
  },
  skills: [
    {
      category: "AI & Automation",
      items: ["n8n", "CrewAI", "OpenAI API (GPT4)", "Deepgram (speech-to-text)", "AssemblyAI", "FFmpeg", "Playwright", "Selenium", "Webhook Orchestration", "ETL Pipelines"]
    },
    {
      category: "Frontend",
      items: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "Redux Toolkit (RTK)", "React Query (TanStack)", "Zustand", "Tailwind CSS", "MUI", "Ant Design", "custom React Hooks"]
    },
    {
      category: "Backend",
      items: ["Node.js", "NestJS", "Express.js", "REST API Design", "GraphQL (Apollo Server)", "WebSockets", "Moleculer (microservices)", "Event-Driven Architecture"]
    },
    {
      category: "Databases",
      items: ["MongoDB (Mongoose)", "PostgreSQL", "MySQL", "Firebase Realtime Database", "Redis (cache & pub/sub)", "ElasticSearch"]
    },
    {
      category: "Cloud & DevOps",
      items: ["AWS (ECS", "ECR", "EC2", "S3", "Lambda)", "Cognito", "CloudFront", "Kubernetes", "Docker", "GitLab CI/CD", "GitHub Actions", "Zero-Downtime Deployments"]
    },
    {
      category: "Auth & Security",
      items: ["JWT", "OAuth 2.0", "RBAC", "Passport.js", "API Rate-Limiting", "Hash-based verification", "HTTPS/TLS"]
    },
    {
      category: "Media & Real-Time",
      items: ["FFmpeg (video processing)", "WebRTC (signaling)", "LiveKit", "Mux", "RTMP Streaming", "Socket.io", "real-time data pipelines"]
    },
    {
      category: "Testing & Tools",
      items: ["Jest", "Supertest", "Playwright (E2E)", "BrowserStack", "Postman", "JIRA", "Agile/Scrum"]
    }
  ],
  experience: [
    {
      role: "Senior Full-Stack Engineer",
      company: "Optimageeks",
      location: "Lahore, Pakistan",
      duration: "09/2024 – Present",
      responsibilities: [
        "Spearheaded end-to-end delivery of 7+ full stack SaaS and CRM platforms React.js frontends consuming NestJS and Node.js backends serving 10,000+ monthly active users with sub 300ms API response times across all production environments.",
        "Architected AI-assisted automation pipelines using n8n and CrewAI to replace manual data sync, approval, and notification workflows eliminating 15+ hours per week of repetitive engineering operations per client deployment.",
        "Integrated OpenAI GPT4 and Deepgram into 2 production SaaS products powering intelligent content generation, automated speech to text transcription, and AI driven data tagging that reduced content ops workload by 40%.",
        "Wired FFmpeg and Playwright media processing pipelines into full stack backend services automating video segmentation, clip extraction, and browser based automation workflows that previously required 3+ hours of manual effort per session.",
        "Engineered event driven ETL pipelines using Moleculer microservices and WebSockets streaming real time data across 4 interconnected services with under 80ms end-to-end latency and zero message loss under load testing.",
        "Deployed containerized full stack applications on AWS AWS (ECS, ECR, EC2, S3, Lambda) with Kubernetes orchestration, sustaining 99.9% uptime SLAs through automated health checks and blue green deployment strategies.",
        "Established GitLab CI/CD pipelines compressing release cycles by 40% enabling weekly zero-downtime deployments with automated test gates covering unit, integration, and E2E test suites.",
        "Guided 3 junior engineers through structured code reviews and AI integration workshops lifting average PR quality scores by 35% and reducing post release defects by 50% within 2 quarters.",
        "Optimized React.js frontend performance across 3 production applications applying code splitting, lazy loading, useMemo/useCallback hooks, and React Query caching strategies that improved Lighthouse scores by an average of 32 points."
      ]
    },
    {
      role: "Associate Software Engineer",
      company: "Dologics",
      location: "Lahore, Pakistan",
      duration: "05/2022 – 08/2024",
      responsibilities: [
        "Contributed full-stack feature modules to 3 client web applications Node.js backend APIs paired with React.js frontend components all projects launched on schedule and within scope.",
        "Compiled 20+ troubleshooting resolutions into a shared knowledge base, cutting average support ticket resolution time by 30% across the engineering team.",
        "Collaborated with senior engineers on system architecture reviews, surfacing 4 integration risks ahead of implementation and preventing costly mid sprint rework cycles.",
        "Assisted development of technical documentation and revised documentation. Collaborated with senior software staff to produce new software solutions.",
        "Gained extensive experience with UI libraries, including Material UI (MUI), Ant Design, and Tailwind CSS. Strong knowledge in writing custom hooks.",
        "Well versed in utilizing the useMemo and useCallback hooks for performance optimization. Expertise in creating efficient, scalable, and maintainable code.",
        "Committed to staying updated with the latest advancements in web development. Dedicated to delivering top notch software solutions.",
        "Expertise in designing and managing Firebase Realtime Database for seamless data synchronization across multiple platforms.",
        "Implemented efficient data structures and security rules to ensure data integrity and security.",
        "Wrote well designed and efficient code by using the best software development practices.",
        "Collaborated with a team to analyze system solutions based on client requirements. Tested troubleshooting methods and documented resolutions for inclusion in the knowledge base for support team use."
      ]
    },
    {
      role: "Junior Software Engineer",
      company: "Onyxtec",
      location: "Lahore, Pakistan",
      duration: "09/2019 - 05/2022",
      responsibilities: [
        "Professional React Developer with 2 years of comprehensive experience in developing dynamic and responsive web applications.",
        "Possess a deep understanding of React concepts and proficient in state management using Redux Toolkit (RTK). Skilled in data fetching with React Query and building flexible APIs with GraphQL.",
        "Utilized useMemo and useCallback hooks for performance optimization. Experienced in creating efficient, scalable, and maintainable code.",
        "Collaborated with a team to analyze system solutions based on client requirements. Tested troubleshooting methods and documented resolutions."
      ]
    }
  ],
  projects: [
    {
      title: "Edit On Spot",
      subtitle: "AI-Powered Video Editing Platform",
      url: "https://editonthespot.com",
      techStack: ["React.js", "Python", "NestJS", "FFmpeg", "AWS Lambda", "Deepgram", "OpenAI API"],
      details: [
        "Constructed the full-stack platform pairing a React.js editor interface with a NestJS backend surfacing Deepgram speech to text transcription, OpenAI GPT4 clip summarization, and FFmpeg video processing as interactive timeline components that editors approve rather than cut manually reducing post-event editing time by 50%.",
        "Leveraged AWS Lambda for serverless FFmpeg job execution, processing 100+ video files per day with auto scaling that kept compute costs 60% lower than equivalent EC2 based processing."
      ]
    },
    {
      title: "Rav.ai",
      subtitle: "Multipurpose AI Creative Content Platform",
      url: "https://rav.ai",
      techStack: ["React.js", "MongoDB", "LiveKit", "OpenAI API", "Multiple AI Models", "User Dashboard"],
      details: [
        "Shipped the full stack product surface for an AI multimedia generation platform React.js frontend exposing podcast creation, AI music generation, and image creation each routing user prompts through 3 distinct AI models via a unified Node.js API layer serving 50,000+ monthly active users with sub 400ms generation response times.",
        "Embedded LiveKit powered real time media tools directly into the browser interface enabling in app recording, AI processing, and playback without page navigation, cutting average user task-completion time by 40% versus competitor platforms."
      ]
    },
    {
      title: "TalkSay",
      subtitle: "Real-Time Web Communication Platform",
      url: "https://talksay.io",
      techStack: ["React.js", "Node.js", "Python Flask", "WebRTC", "REST API", "Selenium", "BrowserStack", "Git"],
      details: [
        "Forged the full-stack communication platform React.js UI paired with a Node.js signaling backend and Python Flask microservice powering WebRTC real-time audio/video sessions with sub 200ms connection latency for users across 15+ countries.",
        "Automated cross-browser regression testing via Selenium and BrowserStack across 8 browser environments, catching 94% of issues pre-production and cutting manual QA time by 60%."
      ]
    }
  ],
  education: {
    degree: "Bachelor of Science in Computer Science",
    institution: "Lahore Garrison University",
    location: "Lahore, Pakistan",
    duration: "2016 – 2020"
  }
};
