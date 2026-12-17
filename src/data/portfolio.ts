/**
 * ============================================================================
 *  PORTFOLIO CONTENT  —  edit ONLY this file to update the website.
 * ============================================================================
 *  Things you will replace later (search this file for "TODO"):
 *   - Profile photo     -> drop  src/assets/profile.jpg  (or .png/.webp). Nothing else to edit.
 *   - Resume PDF        -> replace  public/resume/Rajkumar_Resume.pdf  (keep the same file name)
 *   - Project images    -> put files in  public/images/projects/  and set `image: "/images/projects/name.png"`
 *   - Certificate images-> put files in  public/images/certificates/ and set `image: "/images/certificates/name.png"`
 *   - Project links     -> `github` / `live` fields below (leave "" if you have none)
 *   - Internships       -> `internships` array
 *   - Certifications    -> `certifications` array
 *  Entries with `placeholder: true` show a "Placeholder" badge on the site.
 *  Remove that line once you have entered real details.
 */

export const personal = {
  name: "Rajkumar",
  headline: "Building Intelligent Solutions Through Code.",
  intro:
    "Computer Science Engineering student passionate about AI, model training, software development, and building technology that solves real-world problems.",
  degree: "Bachelor of Engineering – Computer Science and Engineering",
  college: "SRM TRP Engineering College",
  year: "3rd Year",
  graduation: "2028",
  email: "rkrajbhai726@gmail.com",
  phone: "9790260981",
  phoneHref: "+919790260981", // used for tel: link (India country code added)
  linkedin: "https://www.linkedin.com/in/raj-kumar-0a6ba1322/",
  github: "https://github.com/Rajkumar-2724",
  resumePath: "/resume/Rajkumar_Resume.pdf", // TODO: replace the PDF in /public/resume/
  tagline: "CSE student building with AI, one project at a time.",
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export const about = {
  paragraphs: [
    "I'm a third-year Computer Science and Engineering student at SRM TRP Engineering College, expecting to graduate in 2028.",
    "I'm most interested in artificial intelligence and machine learning, especially training models and turning them into practical applications. I enjoy building projects, trying new technologies, and using AI tools thoughtfully to speed up my development workflow.",
  ],
  focus: ["AI and machine learning", "Model training", "Software development", "AI-powered applications"],
};

export const education = [
  {
    institution: "SRM TRP Engineering College",
    program: "Bachelor of Engineering – Computer Science and Engineering",
    detail: "Currently in 3rd year",
    period: "Expected graduation: 2028",
    current: true,
  },
  {
    institution: "Bishop Heber Higher Secondary School",
    program: "Higher Secondary Education",
    detail: "",
    period: "",
    current: false,
  },
];

export const skills = [
  { category: "Programming Languages", items: ["Java", "Python", "C"] },
  { category: "Databases", items: ["MySQL", "MongoDB"] },
  { category: "Web Technologies", items: ["HTML"] },
  { category: "Developer Tools", items: ["Git", "GitHub", "Visual Studio Code", "Antigravity"] },
  {
    category: "AI Productivity Tools",
    items: ["AI development tools", "AI-assisted coding", "AI-powered development workflows"],
    highlight: true,
  },
];

export interface Project {
  name: string;
  description: string;
  tech: string[];
  image?: string; // e.g. "/images/projects/my-project.png"  (16:10 works best)
  github?: string; // "" or undefined hides the button
  live?: string; // "" or undefined hides the button
  featured?: boolean; // first / deployed project
  placeholder?: boolean;
}

// TODO: Replace all three projects. Project #1 is shown large (your deployed project).
export const projects: Project[] = [
  {
    name: "TaskPilot AI",
    description:
      "An AI-powered workspace that brings Kanban boards, real-time collaboration, and Gemini-powered insights together for teams.",
    tech: ["React", "Kanban Boards", "Real-time Collaboration", "Gemini AI"],
    image: "/images/projects/taskpilot.png",
    github: "https://github.com/Rajkumar-2724/TaskPilot-AI",
    live: "https://taskpilot-ai-frontend.vercel.app/",
    featured: true,
  },
  {
    name: "Inspectra AI",
    description:
      "An automated visual inspection platform for industrial quality control, with image, webcam and batch inspection, PASS / REVIEW / FAIL decisions, heatmaps, defect boxes, a review queue, analytics and PDF/CSV reports.",
    tech: ["React", "TypeScript", "FastAPI", "OpenCV", "Tailwind"],
    image: "/images/projects/inspectra-ai.png",
    github: "https://github.com/Rajkumar-2724/Inspectra-Ai",
  },
  {
    name: "Project Three Name",
    description: "TODO: Short description of your third project.",
    tech: ["Technology 1", "Technology 2"],
    image: "",
    github: "",
    placeholder: true,
  },
];

export interface Internship {
  title: string;
  company: string;
  duration: string;
  description: string;
  skills: string[];
  certificate?: string; // link to certificate, "" hides the link
  placeholder?: boolean;
}

// TODO: Replace with your two internships.
export const internships: Internship[] = [
  {
    title: "Full Stack Development Intern",
    company: "Cholix Innovation Pvt Ltd.",
    duration: "15 Jul 2026 – 14 Oct 2026",
    description:
      "Completed a full stack development internship, contributing to web application development and gaining hands-on experience across the stack.",
    skills: ["Full Stack Development", "Web Development"],
    certificate: "/certificates/CHOLIX-2026-00110.pdf",
  },
  {
    title: "Java Full Stack Intern",
    company: "ILIFE Technologies, Trichy",
    duration: "15 Dec 2025 – 02 Jan 2026",
    description:
      "Completed a Java Full Stack internship, gaining hands-on experience in building and working with full stack Java web applications.",
    skills: ["Java", "Full Stack Development"],
    certificate: "/images/certificates/ilife-internship.jpeg",
  },
];

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  image?: string; // e.g. "/images/certificates/cert-1.png"
  verifyUrl?: string; // optional
  placeholder?: boolean;
}

// TODO: Replace with your 4–5 certificates (add or remove entries freely).
export const certifications: Certification[] = [
  {
    name: "Full Stack Development Internship",
    issuer: "Cholix Innovation Pvt Ltd.",
    date: "Oct 2026",
    image: "/images/certificates/cholix-internship.png",
    verifyUrl: "/certificates/CHOLIX-2026-00110.pdf",
  },
  {
    name: "Java Full Stack Internship",
    issuer: "ILIFE Technologies, Trichy",
    date: "Jan 2026",
    image: "/images/certificates/ilife-internship.jpeg",
    verifyUrl: "/images/certificates/ilife-internship.jpeg",
  },
  {
    name: "Science Tech Fest 2025 — Web Creative",
    issuer: "Dhanalakshmi Srinivasan University, Tiruchirappalli",
    date: "Oct 2025",
    image: "/images/certificates/techfest-2025-participation.jpeg",
    verifyUrl: "/images/certificates/techfest-2025-participation.jpeg",
  },
  {
    name: "HorizonXT 2026 — 36-Hour Hackathon",
    issuer: "SRM TRP Engineering College, Tiruchirappalli",
    date: "Oct 2026",
    image: "/images/certificates/horizonxt-2026-hackathon.jpeg",
    verifyUrl: "/images/certificates/horizonxt-2026-hackathon.jpeg",
  },
  {
    name: "Computer Networking",
    issuer: "Cursa",
    date: "Nov 2026",
    image: "/images/certificates/computer-networking-cursa.png",
    verifyUrl: "/images/certificates/computer-networking-cursa.png",
  },
  {
    name: "Cybersecurity & Ethical Hacking",
    issuer: "Cappriciosec University",
    date: "Jan 2026",
    image: "/images/certificates/cyber-ethical-hacking.png",
    verifyUrl: "/certificates/cyber-ethical-hacking.pdf",
  },
];

export const achievements = [
  {
    event: "HorizonXT Hackathon",
    result: "Top 20",
    summary: "Participated in a 36-hour hackathon. Our team secured a Top 20 position.",
    facts: ["36-hour format", "Team entry", "Top 20 finish"],
  },
  {
    event: "Smart India Hackathon (SIH)",
    result: "Team registered",
    summary:
      "Our team was selected through two rounds of the internal hackathon selection process and registered on the official SIH portal.",
    facts: ["Two internal selection rounds cleared", "Registered on the official SIH portal"],
  },
];
