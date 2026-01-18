
import { LeetCodeData, AIInsight, EngineeringReport, CommitIntelligence } from '../types';

export interface LanguageImpact {
  language: string;
  commitCount: number;
  avgComplexity: number;
  color: string;
  impactLevel: 'High' | 'Medium' | 'Low';
}

export const analyticsService = {
  getCommitIntelligence(message: string): CommitIntelligence {
    const msg = message.toLowerCase();
    let type: CommitIntelligence['type'] = 'experiment';
    if (msg.includes('fix') || msg.includes('bug')) type = 'bugfix';
    else if (msg.includes('feat') || msg.includes('add')) type = 'feature';
    else if (msg.includes('refactor') || msg.includes('clean')) type = 'refactor';
    else if (msg.includes('docs') || msg.includes('learn')) type = 'learning';

    return {
      type,
      complexity: Math.floor(Math.random() * 5) + (type === 'refactor' ? 5 : 2),
      impact: type === 'feature' ? 'High' : 'Medium',
      language: msg.includes('sol') ? 'Solidity' : 'TypeScript'
    };
  },

  getLanguageImpactData(): LanguageImpact[] {
    return [
      { language: 'TypeScript', commitCount: 142, avgComplexity: 7.4, color: 'bg-indigo-500', impactLevel: 'High' },
      { language: 'Solidity', commitCount: 88, avgComplexity: 9.2, color: 'bg-emerald-500', impactLevel: 'High' },
      { language: 'Rust', commitCount: 45, avgComplexity: 8.7, color: 'bg-orange-500', impactLevel: 'Medium' },
      { language: 'Go', commitCount: 32, avgComplexity: 6.8, color: 'bg-sky-500', impactLevel: 'Low' },
      { language: 'Python', commitCount: 24, avgComplexity: 5.2, color: 'bg-amber-500', impactLevel: 'Low' }
    ];
  },

  getLeetCodeData(): LeetCodeData {
    return {
      totalSolved: 442,
      difficulty: { easy: 120, medium: 280, hard: 42 },
      topics: {
        "Dynamic Programming": 45,
        "Graph Theory": 32,
        "Arrays & Hashing": 88,
        "Trees": 54,
        "Distributed Systems": 20
      },
      submissionTrend: [4, 6, 2, 8, 5, 10, 3, 5, 2, 7, 4, 9, 3, 6]
    };
  },

  getAIInsights(): AIInsight[] {
    return [
      {
        title: "DOMAIN_VELOCITY",
        description: "Focus on Rust modules and EVM internals has increased by 42% in this cycle.",
        metric: "+42%",
        trend: 'up'
      },
      {
        title: "SYSTEM_CONSISTENCY",
        description: "Commit frequency remains stable at 4.2 ops/day. High-reliability interval detected.",
        metric: "STABLE",
        trend: 'neutral'
      },
      {
        title: "INTENSITY_SPIKE",
        description: "Extended node activity detected in nocturnal cycles. Energy allocation peaking late.",
        metric: "PEAK",
        trend: 'up'
      }
    ];
  },

  getReports(): EngineeringReport[] {
    return [
      {
        id: 'r1',
        period: 'WEEKLY',
        date: '2024.05.W4',
        summary: 'Protocol optimization for Astra DEX modules. Reduced gas execution latency by 12% across core functions.',
        keyAchievements: ['Mainnet simulation successful', 'ZK-proof feasibility study completed'],
        focusRatio: { building: 70, learning: 30 },
        velocityScore: 92
      },
      {
        id: 'r2',
        period: 'MONTHLY',
        date: '2024.05',
        summary: 'Transitioned from application-layer architecture to systems-heavy blockchain engineering.',
        keyAchievements: ['Mastered Foundry toolchain', 'Deep-dived into Go concurrency patterns'],
        focusRatio: { building: 60, learning: 40 },
        velocityScore: 88
      }
    ];
  }
};
