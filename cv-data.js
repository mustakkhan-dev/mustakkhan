/**
 * ============================================================
 *  VIDEO CV CONFIGURATION — MUSTAK KHAN
 * ============================================================
 *  Only you can edit this file via your GitHub account.
 *  To offer a direct PDF resume download for recruiters:
 *  upload your PDF to the repo root named "Mustak-Khan-CV.pdf".
 */

window.CV_DATA = {
  name: "Mustak Khan",
  initials: "MK",
  photo: "./profile.jpg",
  role: "Cloud Engineer",
  tagline:
    "CSE Student | Aspiring AWS & DevOps Engineer | Cloud Infrastructure | Problem Solver | Exploring Tech & Innovation",
  location: "Bhubaneswar, Odisha, India · Open to Remote",
  availability: "Open to cloud & internship roles",
  email: "mkhanmustak06@gmail.com",
  phone: "",
  website: "",
  linkedin: "https://www.linkedin.com/in/mustakkhan66",
  github: "https://github.com/mustakkhan-dev",
  resumeLabel: "Download CV",
  resumePdf: "./Mustak-Khan-CV.pdf",

  summary:
    "Aspiring Cloud Engineer and Computer Science student with solid practical knowledge of AWS infrastructure, cloud fundamentals, virtualization, networking, Python, and SQL. Known for quickly absorbing new technologies and translating them into functional projects. Looking to apply these skills in a collaborative environment to help build and optimize cloud solutions.",

  /**
   * VIDEO CV SOURCE
   *   "reel"    -> Built-in clean animated HD showreel (exports .webm!)
   *   "mp4"     -> Your own recorded video file (e.g. src: "./intro.mp4")
   *   "youtube" -> YouTube link (e.g. src: "https://www.youtube.com/watch?v=...")
   *   "vimeo"   -> Vimeo link (e.g. src: "https://vimeo.com/...")
   */
  video: {
    type: "reel",
    src: "",
    durationSeconds: 30
  },

  reelChapters: [
    {
      time: "0:00",
      label: "Intro",
      kicker: "VIDEO CV · 2026",
      headline: "Mustak Khan",
      subline: "Cloud Engineer · B.Tech CSE",
      detail: "Bhubaneswar, Odisha, India · Open to Remote",
      accent: "#3b82f6"
    },
    {
      time: "0:06",
      label: "Cloud",
      kicker: "EXPERIENCE · 1STOP",
      headline: "Cloud Computing Intern",
      subline: "Hands-on with AWS EC2, S3, VPC, IAM, CloudTrail & Cognito",
      detail: "06/2026 – 07/2026 · Remote",
      accent: "#10b981"
    },
    {
      time: "0:12",
      label: "Projects",
      kicker: "FEATURED WORK",
      headline: "CloudOps Nexus & RecruitIQ",
      subline: "End-to-end CI/CD, AWS Cognito auth & cloud platforms",
      detail: "Jenkins · Docker · Kubernetes · Terraform",
      accent: "#60a5fa"
    },
    {
      time: "0:18",
      label: "Skills",
      kicker: "CORE STACK",
      headline: "AWS · Python · Java · SQL",
      subline: "EC2, VPC, IAM, S3, Lambda, Cognito, MySQL & DynamoDB",
      detail: "Git · GitHub · AWS CLI · Prometheus · Grafana",
      accent: "#94a3b8"
    },
    {
      time: "0:24",
      label: "Contact",
      kicker: "GET IN TOUCH",
      headline: "Let's Work Together",
      subline: "mkhanmustak06@gmail.com",
      detail: "linkedin.com/in/mustakkhan66",
      accent: "#3b82f6"
    }
  ],

  experience: [
    {
      role: "Cloud Computing Intern",
      company: "1Stop",
      period: "06/2026 – 07/2026",
      location: "Remote",
      highlights: [
        "Gained practical experience in cloud computing working with AWS services such as EC2, S3, VPC, IAM, and CloudTrail.",
        "Set up and managed cloud resources to support application deployment and cloud operations.",
        "Configured AWS networking including VPCs, subnets, route tables, and security groups.",
        "Used AWS CLI and SDK tools to manage and interact with cloud infrastructure.",
        "Implemented authentication solutions using Amazon Cognito and explored application deployment with the LAMP stack."
      ]
    }
  ],

  projects: [
    {
      title: "SecureVault – Digital Document Vault",
      year: "11/2026",
      description:
        "Cloud-native document vault designed to securely store, manage, and share sensitive records using private encrypted storage, revocable time-limited links, automated expiry alerts, and security activity auditing.",
      tags: ["AWS", "Cloud Security", "Serverless", "Terraform", "DevOps"],
      liveUrl: "",
      codeUrl: ""
    },
    {
      title: "CloudOps Nexus – CI/CD Pipeline",
      year: "10/2026",
      description:
        "End-to-end CI/CD pipeline automating application building, testing, and deployment using Jenkins, Docker, Kubernetes, and AWS — with Terraform provisioning and Prometheus & Grafana monitoring.",
      tags: ["Jenkins", "Docker", "Kubernetes", "AWS", "Terraform", "Grafana"],
      liveUrl: "",
      codeUrl: ""
    },
    {
      title: "RecruitIQ – Intelligent Recruitment Platform",
      year: "10/2026",
      description:
        "Cloud-based recruitment platform designed to simplify hiring workflows, improve candidate management, and streamline communication between recruiters and job applicants.",
      tags: ["Cloud Computing", "Web Platform", "AWS"],
      liveUrl: "",
      codeUrl: ""
    },
    {
      title: "AR-Navigate – Augmented Reality Navigation System",
      year: "08/2026",
      description:
        "Hackathon-built AR navigation application combining location tracking and augmented reality to deliver intuitive real-world directions, collaboratively designed and pitched to mentors and judges.",
      tags: ["Augmented Reality", "Location Tracking", "Hackathon", "UX Design"],
      liveUrl: "",
      codeUrl: ""
    },
    {
      title: "AWS Cognito User Login System",
      year: "06/2026 – 07/2026",
      description:
        "Secure login and user authentication system built with Amazon Cognito User Pools and Hosted UI integrated into a Laravel web application for seamless sign-in and access management.",
      tags: ["Amazon Cognito", "AWS", "Laravel", "Authentication"],
      liveUrl: "",
      codeUrl: ""
    },
    {
      title: "Serverless To-Do List Application",
      year: "06/2026 – 07/2026",
      description:
        "Cloud-powered task management application enabling users to create, view, edit, and delete tasks via a scalable serverless backend built with AWS Lambda, Amazon API Gateway, and DynamoDB.",
      tags: ["AWS Lambda", "API Gateway", "DynamoDB", "Serverless", "REST API"],
      liveUrl: "",
      codeUrl: ""
    }
  ],

  skills: [
    {
      category: "Cloud & AWS",
      items: ["AWS", "EC2", "VPC", "IAM", "S3", "Lambda", "Cognito", "CloudTrail"]
    },
    {
      category: "Programming & Databases",
      items: ["Python", "Java", "C", "SQL", "MySQL", "DynamoDB"]
    },
    {
      category: "DevOps & Automation",
      items: ["Jenkins", "Docker", "Kubernetes", "Terraform", "Prometheus", "Grafana"]
    },
    {
      category: "Tools & Platforms",
      items: ["Git", "GitHub", "AWS CLI", "AWS SDK", "LAMP Stack", "VS Code"]
    }
  ],

  education: [
    {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "Centurion University of Technology and Management, Bhubaneswar, India",
      period: "2024 – Present",
      detail: ""
    },
    {
      degree: "Higher Secondary (Pure Science), CHSE",
      institution: "NIST Higher Secondary School, Balasore, India",
      period: "2022 – 2024",
      detail: ""
    },
    {
      degree: "Matriculation, BSE",
      institution: "Bholanath Vidyapitha School, Chandaneswar, Balasore",
      period: "2021 – 2022",
      detail: ""
    }
  ]
};
