
export type Project = {
  title: string;
  category: "GenAI" | "Web" | "Analytics";
  description: string;
  tags: string[];
  github?: string;
  live?: string;
};

export const profile = {
  name: "Mounika",
  role: "Computer Science Student | Aspiring Software Developer",
  tagline:
    "Exploring technology, building practical solutions and turning ideas into meaningful applications.",
  location: "India",
  email: "mounikaammulu20@gmail.com",
  githubUsername: "mounikamajeti",
  githubUrl: "https://github.com/mounikamajeti",
  linkedinUrl: "https://www.linkedin.com/in/mounika-majeti-557ba633a/",
  summary:
    "I am a Computer Science and Engineering undergraduate at SRM University-AP with a strong interest in software development, Artificial Intelligence and Data Analytics. I enjoy solving problems, learning new technologies and developing practical projects that combine creativity with technical skills. I am continuously working to strengthen my programming knowledge and gain hands-on experience through projects, internships and hackathons.",
};

export const skills = [
  { name: "Python", level: 82, group: "Programming" },
  { name: "C", level: 76, group: "Programming" },
  { name: "Java", level: 70, group: "Programming" },
  { name: "SQL", level: 72, group: "Data & Analytics" },
  { name: "Power BI", level: 68, group: "Data & Analytics" },
  { name: "Advanced Excel", level: 70, group: "Data & Analytics" },
  { name: "HTML & CSS", level: 78, group: "Web Development" },
  { name: "JavaScript", level: 65, group: "Web Development" },
  { name: "Git & GitHub", level: 65, group: "Tools" },
];

export const education = [
  {
    period: "2024 – 2028",
    title: "B.Tech in Computer Science and Engineering",
    organization: "SRM University-AP",
    detail: "CGPA: 8.83/10",
  },
];

export const experience = [
  {
    period: "May 2026 – July 2026",
    title: "Research Intern",
    organization: "SRM University-AP",
    detail:
      "Participated in a remote research internship, gaining experience in research activities and technical problem-solving.",
  },
  {
    period: "May 2026 – July 2026",
    title: "Intern",
    organization: "SmartBridge",
    detail:
      "Worked on practical technology-based learning activities and developed hands-on technical skills through internship work.",
  },
  {
    period: "June 2026 – July 2026",
    title: "AI Intern",
    organization: "CodeAlpha",
    detail:
      "Gained practical exposure to Artificial Intelligence through internship tasks and hands-on project development.",
  },
];

export const achievements = [
  "Selected for the final round of the Smart India Hackathon (SIH).",
  "Participated in the Quantum Hackathon.",
  "Successfully completed a Python programming course.",
  "Successfully completed a Java programming course.",
];


export const projects: Project[] = [
  {
    title: "AI Object Detection and Tracking System",
    category: "GenAI",
    description:
      "A computer vision project focused on detecting and tracking objects in video streams using AI-based techniques.",
    tags: ["Python", "OpenCV", "Computer Vision"],
    github:
      "https://github.com/mounikamajeti/AI-Object-Detection-and-Tracking-System",
  },
  {
    title: "Smart Delivery Route Optimizer",
    category: "Web",
    description:
      "A route optimization project designed to explore efficient delivery planning using algorithms and problem-solving techniques.",
    tags: ["Python", "Algorithms", "Optimization"],
    github:
      "https://github.com/mounikamajeti/Smart-Delivery-Route-Optimizer",
  },
  {
    title: "Physical Layer Cross Authentication",
    category: "GenAI",
    description:
      "A cybersecurity-focused project exploring authentication techniques at the physical layer for secure communication.",
    tags: ["Python", "Cybersecurity", "Authentication"],
    github:
      "https://github.com/mounikamajeti/Physical-Layer-Cross-Authentication-",
  },
  {
    title: "Retail Sales Analytics",
    category: "Analytics",
    description:
      "A data analytics project focused on examining retail sales data and communicating insights through data analysis and visualization.",
    tags: ["Python", "SQL", "Data Analytics"],
    github:
      "https://github.com/mounikamajeti/Retail-Sales-Analytics",
  },
  {
    title: "AI Language Translation Tool",
    category: "GenAI",
    description:
      "An AI language translation application exploring text translation between different languages.",
    tags: ["Python", "AI", "Flask"],
    github:
      "https://github.com/mounikamajeti/AI-Language-Translation-Tool",
  },
  {
    title: "Hospital Queue Management System",
    category: "Web",
    description:
      "A data structures and algorithms simulation for managing hospital patient queues and prioritizing patients.",
    tags: ["C++", "Data Structures", "Queues"],
    github:
      "https://github.com/mounikamajeti/Queue-management-system-in-Hospitals-DSA-Simulation",
  },
];
