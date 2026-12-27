// Strictly factual configuration for AI and Data views.
// No unsupported metrics or unverified claims.

const sharedCertifications = [
  "AWS Data Engineering for Generative AI Applications",
  "AWS Connecting Systems and Machines for Industrial Manufacturing",
  "Microsoft Azure Cloud Computing (SDP)",
  "DeepLearning.AI Machine Learning Specialization",
  "ExcelR Data Analytics (in progress)"
];

const sharedExperience = [
  {
    period: "Sep to Oct 2026",
    role: "Sports Analyst (Contract)",
    organization: "Hudl India",
    description: "Contract role following traineeship at Hudl India."
  },
  {
    period: "Aug to Sep 2026",
    role: "Sports Analyst Trainee",
    organization: "Hudl India",
    description: "Traineeship focused on football match-event analysis and quality checking in Wyscout."
  },
  {
    period: "Dec 2025 to Feb 2026",
    role: "Full Stack & ML Intern",
    organization: "Talent Corner HR Services",
    description: "Flask REST APIs, OTP login, PostgreSQL schema changes in a 60,000+ profile database."
  }
];

const sharedEducation = [
  {
    period: "2023 to 2026",
    role: "B.Sc. Computer Science (AI & ML)",
    organization: "Nagindas Khandwala College",
    description: "CGPA 7.5"
  }
];

const sharedStats = [
  {
    value: "84.4%",
    caption: "mAP@50, Sports Analyser (validation split)"
  },
  {
    value: "133",
    caption: "tests (AURA HUD)"
  },
  {
    value: "38",
    caption: "REST endpoints (PokéArchitect)"
  },
  {
    value: "60,000+",
    caption: "profiles (Talent Corner database)"
  }
];

export const viewsData = {
  ai: {
    id: "ai",
    label: "AI / Backend",
    toggleText: "Switch to Data Analyst view",
    headline: "AI & BACKEND ENGINEER",
    subheadline: "Local LLMs, RAG and computer vision on a 4 GB GPU. Available full-time from January 2027, Mumbai or remote in India.",
    resumeFile: "./resumes/resume-ai-backend.pdf",
    resumeDownloadName: "Krutik_Tikam_AI_Backend_Resume.pdf",
    resumeLabel: "AI & Backend Resume",
    stats: sharedStats,
    skillsGroups: [
      {
        category: "AI/ML",
        skills: "PyTorch, YOLOv8, OpenCV, RAG (ChromaDB, sentence-transformers), Local LLMs (Ollama), Faster-Whisper, SymPy"
      },
      {
        category: "Backend",
        skills: "Python, FastAPI (Async), Flask, Node.js, PostgreSQL, SQLite (WAL), REST, WebSockets"
      },
      {
        category: "Other",
        skills: "Rust (Tauri), React, TypeScript, Git/GitHub Actions, Postman"
      }
    ],
    certifications: sharedCertifications,
    experience: sharedExperience,
    education: sharedEducation
  },

  data: {
    id: "data",
    label: "Data Analyst",
    toggleText: "Switch to AI & Backend view",
    headline: "DATA ANALYST",
    subheadline: "Python, SQL, dashboards and sports-analytics workflows. Available full-time from January 2027, Mumbai or remote in India.",
    resumeFile: "./resumes/resume-data-analytics.pdf",
    resumeDownloadName: "Krutik_Tikam_Data_Analyst_Resume.pdf",
    resumeLabel: "Data & Analytics Resume",
    stats: sharedStats,
    skillsGroups: [
      {
        category: "Analytics",
        skills: "Python (Pandas, NumPy), SQL (PostgreSQL, SQLite), Power BI, Tableau, Streamlit, scikit-learn, XGBoost"
      },
      {
        category: "Data Engineering",
        skills: "ETL pipelines, web scraping, FastAPI, Flask, REST APIs"
      },
      {
        category: "Computer Vision",
        skills: "YOLOv8, OpenCV, object tracking"
      }
    ],
    certifications: sharedCertifications,
    experience: sharedExperience,
    education: sharedEducation
  }
};

export const howIWorkSteps = [
  {
    step: "01",
    badge: "Build",
    text: "Small local-first systems on a 4 GB GPU."
  },
  {
    step: "02",
    badge: "Measure",
    text: "Latency, memory and accuracy on real hardware."
  },
  {
    step: "03",
    badge: "Verify",
    text: "SymPy, AST, Tree-Sitter and Ruff checks; CI and tests on key repos."
  },
  {
    step: "04",
    badge: "Document",
    text: "READMEs with limits and next steps."
  }
];

export const contactInfo = {
  email: "krutiktikam7@gmail.com",
  github: "https://github.com/krutiktikam",
  linkedin: "https://linkedin.com/in/krutik-tikam-95339b286"
};
