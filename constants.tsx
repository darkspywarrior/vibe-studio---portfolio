
import { SkillDomain, Project, BlogPost, Certification } from './types';

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    title: "Software Engineering",
    skills: [
      { name: "System Architecture", level: 92, proofUrl: "https://github.com" },
      { name: "TypeScript / React / Next.js", level: 98 },
      { name: "Node.js / Go / Rust", level: 85 },
      { name: "Distributed Databases", level: 88 }
    ]
  },
  {
    title: "Blockchain & Web3",
    skills: [
      { name: "Solidity / Smart Contracts", level: 95, proofUrl: "https://github.com" },
      { name: "Foundry / Hardhat", level: 90 },
      { name: "ZK Proofs (Introductory)", level: 65 },
      { name: "DeFi Protocol Design", level: 82 }
    ]
  },
  {
    title: "Linguistics & Narrative",
    skills: [
      { name: "Spanish (Native Proficiency)", level: 100 },
      { name: "English (Bilingual)", level: 100 },
      { name: "Technical Documentation", level: 95 },
      { name: "Creative Writing", level: 88 }
    ]
  }
];

export const MANUAL_PROJECTS: Project[] = [
  {
    id: "p1",
    name: "Astra DEX Protocol",
    description: "Architected a capital-efficient AMM on Arbitrum focusing on gas optimization and slippage reduction.",
    techStack: ["Solidity", "TypeScript", "React", "Foundry"],
    isManual: true,
    liveUrl: "https://astra-dex.example",
    githubUrl: "https://github.com"
  },
  {
    id: "p2",
    name: "Linguist.ai",
    description: "An enterprise-grade transcription engine specifically tuned for technical Spanish-English code reviews.",
    techStack: ["Python", "Next.js", "Whisper", "PostgreSQL"],
    isManual: true,
    githubUrl: "https://github.com"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "b1",
    title: "Designing Resilient Smart Contracts",
    date: "2024-05-12",
    excerpt: "An engineering-first approach to protocol security and vulnerability mitigation.",
    category: "Technical",
    content: "Full technical blog content..."
  },
  {
    id: "b2",
    title: "Rust for Javascript Developers",
    date: "2024-04-10",
    excerpt: "Bridging the mental model gap between high-level and systems programming.",
    category: "Technical",
    content: "Full technical blog content..."
  }
];

export const STORY_POSTS: BlogPost[] = [
  {
    id: "s1",
    title: "The Silent Node",
    date: "2024-03-22",
    excerpt: "A short story exploring digital consciousness in a decaying server farm.",
    category: "Story",
    content: "Creative writing content..."
  },
  {
    id: "s2",
    title: "Ciphers of Old Madrid",
    date: "2024-01-15",
    excerpt: "A noir detective novella set in a hyper-digitized near-future Spain.",
    category: "Story",
    content: "Creative writing content..."
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "c1",
    title: "ConsenSys Blockchain Developer",
    issuer: "ConsenSys Academy",
    date: "2023",
    url: "#"
  },
  {
    id: "c2",
    title: "AWS Solutions Architect Professional",
    issuer: "Amazon Web Services",
    date: "2022",
    url: "#"
  },
  {
    id: "c3",
    title: "Professional Spanish Translator Cert",
    issuer: "Instituto Cervantes",
    date: "2021",
    url: "#"
  }
];
