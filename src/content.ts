import type { Project } from "./types";
export const profile = {
  name: "Madhusudhanan S",
  brand: "MADHU",
  email: "madhusudhanan4321@gmail.com",
  github: "https://github.com/Madhu192005",
  linkedin: "https://www.linkedin.com/in/madhusudhanan-s-663b3a199/",
  location: "Tiruchirappalli, Tamil Nadu, India",
};
const repo = (name: string) => profile.github + "/" + name;
export const projects: Project[] = [
  {
    title: "Echo Base AI",
    screenshot: "work/echo.webp",
    showcase: {
      label: "Echo Base AI",
      summary: "A multilingual AI voice assistant for laptop troubleshooting.",
      problem:
        "How can laptop users get troubleshooting help in their own language?",
    },
    category: "AI / Software Development",
    filters: ["Software", "AI/ML"],
    description:
      "A multilingual AI voice support assistant for laptop troubleshooting. Context-aware conversations combine retrieval, voice interaction and support-message generation across web and Android.",
    stack: ["JavaScript", "Java", "RAG", "ElevenLabs", "Capacitor"],
    repo: repo("voicecore-android"),
    demo: "https://madhu192005.github.io/voice-core/",
  },
  {
    title: "Supply Chain and Inventory Management",
    screenshot: "work/supply.webp",
    showcase: {
      label: "Supply Chain",
      summary:
        "Stock audits, procurement tracking and supplier reliability in one place.",
      problem:
        "How can a team audit stock and monitor procurement across different access roles?",
    },
    category: "Full Stack / Business Analysis",
    filters: ["Software", "Analytics"],
    description:
      "Inventory auditing and stock management with role-based access, procurement tracking and supplier reliability analytics.",
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "SQLite"],
    repo: repo("SCM-JS"),
  },
  {
    title: "ZIP Compression and Decompression CLI",
    screenshot: "work/zip.webp",
    showcase: {
      label: "ZIP CLI",
      summary:
        "A Rust command-line tool for archiving files and folders with DEFLATE.",
      problem:
        "How can a command-line tool archive entire directory trees and extract them safely?",
      illustration: true,
    },
    category: "Systems Programming",
    filters: ["Software"],
    description:
      "A Rust-based command-line utility for compressing and decompressing files and directories using DEFLATE compression.",
    stack: ["Rust", "DEFLATE", "CLI", "DFS"],
    features: [
      "ZIP compression and decompression",
      "Recursive directory traversal",
      "File system operations",
      "Safe error handling",
    ],
    repo: repo("Zip-Compression-Decompression"),
  },
  {
    title: "Electricity Demand Prediction",
    screenshot: "work/demand.webp",
    showcase: {
      label: "Electricity Demand",
      summary:
        "A model that forecasts electricity demand from past consumption.",
      problem:
        "How can historical consumption inform electricity demand forecasts?",
      illustration: true,
    },
    category: "Machine Learning",
    filters: ["AI/ML", "Analytics"],
    description:
      "A machine learning project that analyzes historical electricity consumption and forecasts future demand patterns.",
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
    features: [
      "Data preprocessing",
      "Historical consumption analysis",
      "Feature engineering",
      "Demand forecasting",
      "Data visualization",
    ],
    repo: repo("Electricity-Demand-Prediction"),
  },
  {
    title: "AI-Based Chatbot Museum Registration System",
    category: "Web Development / AI",
    filters: ["Software", "AI/ML"],
    description:
      "A conversational visitor registration workflow with a responsive interface and structured visitor management.",
    stack: ["HTML", "CSS", "JavaScript", "SQL"],
  },
  {
    title: "Medicine Reminder App",
    category: "Application Development",
    filters: ["Software"],
    description:
      "A medication planner for tracking routines and managing reminders.",
    stack: ["React Native", "JavaScript"],
  },
  {
    title: "Sales Prediction and Analytics",
    category: "Data Analytics / ML",
    filters: ["AI/ML", "Analytics"],
    description:
      "Sales trend analysis through data cleaning, exploratory analysis, predictive modeling and business reporting.",
    stack: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Power BI",
    ],
  },
  {
    title: "Food Delivery UI/UX Design",
    category: "UI/UX",
    filters: ["UI/UX"],
    description:
      "Wireframes and interactive prototypes covering restaurant browsing, checkout and order tracking with reusable design components.",
    stack: ["Figma", "UI/UX Design"],
  },
  {
    title: "E-commerce SEO and Content Marketing",
    category: "Digital Marketing",
    filters: ["Digital Marketing"],
    description:
      "Keyword research, 50+ optimized product descriptions, technical SEO exploration and content planning.",
    stack: ["SEO", "Keyword Research", "Content Strategy"],
  },
  {
    title: "Social Media and Influencer Campaign",
    category: "Digital Marketing",
    filters: ["Digital Marketing"],
    description:
      "Planned multi-platform strategies, influencer partnerships, brand collaborations and audience engagement.",
    stack: ["Social Media Marketing", "Campaign Planning"],
  },
  {
    title: "SEO Growth and Website Optimization",
    screenshot: "work/seo.webp",
    showcase: {
      label: "SEO Growth",
      summary: "A digital marketing agency website and SEO demonstration.",
      problem:
        "How can a digital agency present its services and help visitors find the next step?",
    },
    category: "Digital Marketing",
    filters: ["Digital Marketing"],
    description:
      "A digital marketing agency website demonstration and SEO project.",
    stack: ["SEO", "Website Optimization"],
    demo: "https://madhu192005.github.io/smartreach-digital-demo/",
  },
  {
    title: "Personal Portfolio",
    screenshot: "work/portfolio.webp",
    category: "Web Development",
    filters: ["Software"],
    description:
      "A responsive personal portfolio showcasing projects, skills and professional achievements.",
    stack: ["HTML", "CSS"],
    demo: "https://madhu192005.github.io/new_portfolio/",
  },
];
export const skills: Record<string, string> = {
  Programming: "Java, Python, Rust (Basics), JavaScript, TypeScript, SQL",
  Frontend: "HTML5, CSS3, JavaScript, React, Responsive Design",
  Backend: "Node.js, Express.js, REST APIs, JWT, RBAC",
  Databases: "MySQL, PostgreSQL, MongoDB",
  "AI and Machine Learning":
    "Machine Learning, RAG, ElevenLabs, Scikit-learn, Pandas, NumPy, Matplotlib",
  "Cloud and Developer Tools":
    "OCI, Docker (Basics), Git, GitHub, Postman, Capacitor",
  Testing: "Selenium, Jira, API Testing, Test Cases",
  "UI/UX":
    "Figma, Canva, UI/UX Design, Wireframing, Prototyping, User Flows, User-Centered Design",
  Analytics:
    "Power BI, Microsoft Excel, Data Cleaning, Data Analysis, Data Visualization, Reporting, KPI Analysis",
  "Business Analysis":
    "Requirements Gathering, Business Process Analysis, User Stories, Gap Analysis, Stakeholder Analysis, SDLC, Agile, Scrum",
  "Digital Marketing":
    "On-page SEO, Off-page SEO, Technical SEO, Keyword Research, Content Marketing, Social Media Marketing, Copywriting, PPC Fundamentals, Email Marketing",
  "Marketing Tools":
    "Google Analytics 4, Google Ads, Meta Ads Manager, Google Search Console, Looker Studio, Mailchimp, HubSpot, WordPress",
  "Soft Skills":
    "Problem Solving, Creative Thinking, Analytical Thinking, Communication, Team Collaboration, Attention to Detail, Time Management, Adaptability",
};
export const services = [
  [
    "Website Creation",
    "Responsive modern websites focused on performance and usability.",
  ],
  [
    "UI/UX and Visual Design",
    "Wireframes, prototypes, application designs and branding materials.",
  ],
  [
    "AI/ML Mini Projects",
    "Practical machine learning and predictive solutions.",
  ],
  [
    "Full Stack Development",
    "End-to-end frontend, backend, database and API development.",
  ],
  [
    "AI Automation",
    "Intelligent automation workflows for business and productivity.",
  ],
  [
    "Technical Writing",
    "Developer documentation and technical implementation guides.",
  ],
  ["Blog Writing", "Technical and creative articles for Medium and Hashnode."],
  [
    "Digital Marketing",
    "SEO, keyword research, content strategy and website optimization.",
  ],
];
export const certs = [
  "Oracle Cloud Infrastructure 2025 Certified Foundations Associate — Oracle",
  "AI Fundamentals — IBM SkillsBuild",
  "Digital Marketing — HubSpot",
  "UI/UX Design — Accenture",
];
export const articles = [
  ["Docker Deployment using GitHub", "Medium"],
  ["DEFLATE in ZIP Compression", "Medium"],
  ["Rust Ownership and Borrowing", "Hashnode"],
];
export const achievements = [
  "Secured 4th place in the TANSAM Hackathon at Excel College.",
  "Participated in Smart India Hackathon at the national level.",
  "Contributed documentation to Rust open-source projects on GitHub.",
  "Organized the departmental Linker Event for juniors.",
  "Published technical articles on Docker, DEFLATE and Rust.",
];
export const resumes = [
  ["Software Developer", "software-developer"],
  ["Business Analyst", "business-analyst"],
  ["Digital Marketing", "digital-marketing"],
];
export const education = [
  "B.Tech — Computer Science and Business Systems",
  "Saranathan College of Engineering",
  "2022 – 2026",
  "CGPA 8.1/10 · Tiruchirappalli, Tamil Nadu",
];
export const experience = [
  [
    "Web Developer Intern",
    "Codsoft Technologies",
    "Oct – Nov 2025 · Remote",
    "Developed a robotics components e-commerce platform with product browsing, shopping cart management and checkout workflows. Applied frontend development and database integration skills.",
  ],
  [
    "Data Visualization Job Simulation",
    "Tata Group — Forage",
    "June 2025 · Virtual",
    "Completed a virtual job simulation involving business data visualization, interactive dashboards and operational analysis.",
  ],
];
