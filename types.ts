
export interface Skill {
  name: string;
  level: number; // 0-100
  proofUrl?: string;
}

export interface SkillDomain {
  title: string;
  skills: Skill[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  isManual?: boolean;
}

export interface GitHubEvent {
  id: string;
  type: string;
  actor: { login: string; avatar_url: string };
  repo: { name: string };
  created_at: string;
  payload: any;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  category: 'Technical' | 'Story';
  content: string;
  wordCount?: number;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface BlockchainEvent {
  id: string;
  type: 'Deployment' | 'Transaction' | 'Interaction';
  network: 'Ethereum' | 'Arbitrum' | 'Polygon';
  hash: string;
  timestamp: string;
  description: string;
}

export interface TranscriptEvent {
  id: string;
  sourceLanguage: string;
  targetLanguage: string;
  confidence: number;
  duration: number; // seconds
  timestamp: string;
  type: 'Translation' | 'Transcription';
}

export type ActivityType = 'code' | 'writing' | 'blockchain' | 'language' | 'none';

export interface LiveActivity {
  id: string;
  type: ActivityType;
  timestamp: string;
  title: string;
  metadata: any;
}

// Added missing types for analytics service
export interface LeetCodeData {
  totalSolved: number;
  difficulty: { easy: number; medium: number; hard: number };
  topics: { [key: string]: number };
  submissionTrend: number[];
}

export interface AIInsight {
  title: string;
  description: string;
  metric: string;
  trend: 'up' | 'down' | 'neutral';
}

export interface EngineeringReport {
  id: string;
  period: string;
  date: string;
  summary: string;
  keyAchievements: string[];
  focusRatio: { building: number; learning: number };
  velocityScore: number;
}

export interface CommitIntelligence {
  type: 'feature' | 'bugfix' | 'refactor' | 'learning' | 'experiment';
  complexity: number;
  impact: 'High' | 'Medium' | 'Low';
  language: string;
}
