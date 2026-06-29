import {
  BarChart3,
  Binary,
  BrainCircuit,
  Code2,
  Database,
  FileText,
  GitBranch,
  GraduationCap,
  Layers3,
  LineChart,
  MapPin,
  Network,
  Sparkles,
  Wrench
} from "lucide-react";

export const profile = {
  name: "Syed Ayan Hyder",
  logo: "Syed Ayan Hyder",
  initials: "SAH",
  headline: "Data Science & Machine Learning Enthusiast",
  location: "Bangalore, India",
  resumeUrl: "/resume.pdf",
  profileImage: "/profile.jpg",
  githubUrl: "https://github.com/ayan-hyder",
  linkedInUrl: "https://www.linkedin.com/in/ayan-hyder/",
  bio: "Passionate about Machine Learning, Artificial Intelligence, Data Science and Analytics. I enjoy building intelligent systems that solve real-world problems using predictive analytics, recommendation systems and data-driven insights.",
  availability:
    "Currently pursuing B.E. in Computer Science and Engineering and actively looking for internships and entry-level opportunities in Data Science, Machine Learning and AI."
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" }
];

export const stats = [
  { label: "Core ML Areas", value: 6, suffix: "+" },
  { label: "Technical Skills", value: 24, suffix: "+" },
  { label: "Featured Projects", value: 3, suffix: "" }
];

export const highlights = [
  "Machine Learning",
  "Data Science",
  "Artificial Intelligence",
  "Analytics",
  "Recommendation Systems",
  "Predictive Modelling"
];

export const skillGroups = [
  {
    title: "Programming",
    icon: Code2,
    skills: ["Python"]
  },
  {
    title: "Machine Learning",
    icon: Layers3,
    skills: ["Machine Learning", "Deep Learning", "Scikit-Learn", "TensorFlow"]
  },
  {
    title: "Data Science",
    icon: BrainCircuit,
    skills: ["Pandas", "NumPy", "Statistics"]
  },
  {
    title: "Data Visualization",
    icon: BarChart3,
    skills: ["Power BI", "Tableau"]
  },
  {
    title: "Database",
    icon: Database,
    skills: ["SQL"]
  },
  {
    title: "Other",
    icon: Wrench,
    skills: ["VS Code", "Jupyter Notebook", "Git", "GitHub", "Figma"]
  }
];

export const projects = [
  {
    title: "LinkedIn Job Market Intelligence Platform",
    description:
      "Analyzed LinkedIn job postings to identify hiring trends, salary insights, in-demand skills and market intelligence using data analytics and visualization.",
    image: "/projects/job-market-intelligence.png",
    tech: ["Python", "Pandas", "Plotly", "Machine Learning"],
    githubUrl: `${profile.githubUrl}?tab=repositories`,
    liveUrl: null,
    icon: LineChart
  },
  {
    title: "Intelligent Job Recommendation Engine",
    description:
      "Built an intelligent recommendation system that matches job seekers with relevant job opportunities based on skills, interests and experience.",
    image: "/projects/recommendation-engine.png",
    tech: ["Python", "Scikit-Learn", "Recommendation Systems", "NLP"],
    githubUrl: `${profile.githubUrl}?tab=repositories`,
    liveUrl: null,
    icon: Sparkles
  },
  {
    title: "Employee Attrition Prediction System",
    description:
      "Developed a machine learning model to predict employee attrition and help organizations improve workforce retention.",
    image: "/projects/attrition-prediction.png",
    tech: ["Python", "Random Forest", "Logistic Regression", "Power BI"],
    githubUrl: `${profile.githubUrl}?tab=repositories`,
    liveUrl: null,
    icon: Binary
  }
];

export const education = [
  {
    degree: "Bachelor of Engineering",
    field: "Computer Science and Engineering",
    institution: "KS Institute of Technology",
    board: "VTU",
    icon: GraduationCap
  }
];

export const contactLinks = [
  {
    label: "GitHub",
    href: profile.githubUrl,
    icon: GitBranch
  },
  {
    label: "LinkedIn",
    href: profile.linkedInUrl,
    icon: Network
  },
  {
    label: "Resume",
    href: profile.resumeUrl,
    icon: FileText
  },
  {
    label: profile.location,
    href: "#contact",
    icon: MapPin
  }
];
