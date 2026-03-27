// ============================================================
//  data.js — Edit this file to update your portfolio content
// ============================================================

export const personalInfo = {
  name: "Metpally Akshaya",
  intro:
    "I'm an AIML student who loves solving problems and creating impactful web applications. With a strong curiosity for technology, I enjoy turning ideas into real-world solutions through code.",
  bio: "Curious mind exploring AI & building web solutions that matter.",
  profileImage: "/profile.png",
  cgpa: "8.86",
  resume: "/resume/akshaya_resume.pdf",
};

export const skills = [
  { name: "Java",       level: "Proficient"   },
  { name: "Python",    level: "Strong"       },
  { name: "C++",       level: "Strong"       },
  { name: "HTML",      level: "Intermediate" },
  { name: "CSS",       level: "Intermediate" },
  { name: "JavaScript",level: "Intermediate" },
];

export const tools = ["Git", "GitHub", "VS Code", "Postman", "Jupyter Notebook", "npm", "pip", "Vercel", "Railway", "Netlify"];

export const projects = [
  {
    id: 1,
    title: "SecureGuard Dashboard",
    description:
      "A full-stack cybersecurity analytics dashboard with real-time threat monitoring, phishing scan history, and interactive charts.",
    techStack: ["React", "Node.js", "Socket.IO", "MongoDB", "Express", "Chart.js", "JWT"],
    platforms: ["Vercel"],
    github: "https://github.com/metpallyakshayareddy-lab/secureguard-",
    liveDemo: "https://secureguard-wdfo.vercel.app/",
  },
  {
    id: 2,
    title: "GhostX – Fake Review Detection System",
    description:
      "A group project — an intelligent system that detects fake and fraudulent product reviews using machine learning and NLP techniques, helping users make trustworthy purchase decisions.",
    techStack: ["Python", "Flask", "Scikit-learn", "NLP", "HTML", "CSS", "JavaScript"],
    platforms: ["Railway"],
    github: "https://github.com/AkshithaMetpally/my-web-project",
    liveDemo: "https://my-project-production-3b10.up.railway.app/",
    isGroupProject: true,
  },
];

export const certificates = [
  {
    id: 1,
    title: "Participant – Hackforge 2026 National Level Hackathon (CMRIT)",
    image: "/certificates/cert1.jpg",
    link: "/certificates/cert1.jpg",
  },
  {
    id: 2,
    title: "Participant – Tech24 Hackathon (GDG MBU & IEEE)",
    image: "/certificates/cert2.jpg",
    link: "/certificates/cert2.jpg",
  },
];

export const contact = {
  email: "metpallyakshayareddy@gmail.com",
  github: "https://github.com/metpallyakshayareddy-lab",
  linkedin: "https://www.linkedin.com/in/akshaya-reddy-metpally-31b246393",
  location: "Hyderabad,Telangana , India",
}
