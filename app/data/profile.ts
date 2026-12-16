export const profile = {
  name: "Venkata Virat Vallabhaneni",
  displayName: "Virat",
  location: "Hyderabad, Telangana, India",
  education: {
    degree: "B.Tech in Computer Science and Engineering",
    university: "GITAM, Hyderabad",
    graduation: "2028",
    cgpa: "8.87/10",
  },
  links: {
    github: "https://github.com/venkatavirat",
    linkedin: "https://www.linkedin.com/in/venkata-virat-vallabhaneni-118b69347/",
  },
  email: "vvenkatavirat@gmail.com",
  resume: "/Virat_V_Resume.pdf",
};

export const skills = [
  { title: "Languages", items: ["JavaScript", "Python"] },
  { title: "Frontend", items: ["HTML", "CSS", "React.js", "Vite"] },
  { title: "Backend", items: ["Node.js", "Express.js", "Flask"] },
  { title: "Database", items: ["MongoDB"] },
  { title: "Developer Tools", items: ["Git", "GitHub", "VS Code", "npm"] },
  { title: "Exploring", items: ["Artificial Intelligence", "Machine Learning", "Generative AI", "Retrieval-Augmented Generation"] },
];

export const projects = [
  {
    name: "SpendWise",
    type: "Personal finance",
    status: "Under development",
    description:
      "A full-stack learning project for recording transactions and understanding everyday spending habits.",
    features: ["Add transactions", "Recent activity", "Transaction history", "Spending analytics planned"],
    technologies: ["React.js", "JavaScript", "Vite", "CSS", "Node.js", "Express.js", "MongoDB planned"],
    github: "https://github.com/venkatavirat/SpendWise",
    accent: "#FF6B6B",
    variant: "spend",
  },
  {
    name: "TaskFlow",
    type: "Student productivity",
    status: "In development",
    description:
      "A student-first productivity workspace for organizing academic tasks, deadlines and university responsibilities.",
    features: ["Personal tasks", "Priority scheduling", "Deadline tracking", "Academic calendar planned"],
    technologies: ["React", "Node.js", "Express", "MongoDB", "JavaScript"],
    github: "https://github.com/venkatavirat/taskflow",
    accent: "#F5C944",
    variant: "task",
  },
  {
    name: "G-Notes",
    type: "University notes platform",
    status: "Active development",
    description:
      "A full-stack note-taking application that allows users to create, manage, organize, and store their notes.",
    features: ["JWT authentication", "Note search", "PDF/PPT uploads", "Semester filters", "Uploader controls"],
    technologies: ["React", "Vite", "Node.js", "Express.js", "MongoDB", "Cloudinary"],
    github: "https://github.com/venkatavirat/G-Notes",
    liveDemo: "https://g-notes-flax.vercel.app/",
    showAllTechnologies: true,
    accent: "#62C48A",
    variant: "notes",
  },
  {
    name: "DP World BITS Hyderabad 2026 Hackathon",
    type: "Hackathon project",
    status: "Hackathon 2026",
    description:
      "Participated in the DP World BITS Hyderabad 2026 Hackathon, working on an AI-based project.",
    features: ["AI project", "Hackathon collaboration", "Problem exploration", "Details to be updated"],
    technologies: ["AI / ML", "Project details pending"],
    github: null,
    accent: "#5AA3F0",
    variant: "hack",
  },
  {
    name: "AI Internship Hunter",
    type: "AI internship platform",
    status: "Live",
    description:
      "An AI-powered platform that helps students discover relevant internships and assess how well each opportunity matches their profile.",
    features: ["Internship discovery", "AI profile matching", "Match insights"],
    technologies: ["React", "JavaScript"],
    github: "https://github.com/venkatavirat/ai-internship-hunter",
    liveDemo: "https://internship-hunter-jet.vercel.app/",
    accent: "#62C48A",
    variant: "hunter",
  },
];
